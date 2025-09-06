import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addTokenToWatchlist } from "../store/slices/portfolioSlice";
import { coingeckoApi, type SearchResult } from "../services/coingecko";
import starIcon from "../assets/star.png";
import checkCircleIcon from "../assets/check_circle.png";
import "./AddTokenModal.css";

interface AddTokenModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddTokenModal: React.FC<AddTokenModalProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const { watchlist } = useAppSelector((state) => state.portfolio);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [trendingTokens, setTrendingTokens] = useState<SearchResult[]>([]);
  const [selectedTokens, setSelectedTokens] = useState<Set<string>>(new Set());
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingTrending, setIsLoadingTrending] = useState(false);

  const watchlistIds = useMemo(
    () => new Set(watchlist.map((token) => token.id)),
    [watchlist]
  );

  // Load trending tokens on mount
  useEffect(() => {
    if (isOpen) {
      loadTrendingTokens();
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      // Restore body scroll when modal is closed
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to restore scroll on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const loadTrendingTokens = async () => {
    setIsLoadingTrending(true);
    try {
      const trending = await coingeckoApi.getTrendingTokens();
      setTrendingTokens(
        trending.filter((token) => !watchlistIds.has(token.id))
      );
    } catch (error) {
      console.error("Failed to load trending tokens:", error);
    } finally {
      setIsLoadingTrending(false);
    }
  };

  // Debounced search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsSearching(true);
      try {
        const results = await coingeckoApi.searchTokens(searchQuery);
        setSearchResults(
          results.filter((token) => !watchlistIds.has(token.id))
        );
      } catch (error) {
        console.error("Search failed:", error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, watchlistIds]);

  const handleTokenSelect = useCallback((tokenId: string) => {
    setSelectedTokens((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(tokenId)) {
        newSet.delete(tokenId);
      } else {
        newSet.add(tokenId);
      }
      return newSet;
    });
  }, []);

  const handleAddTokens = async () => {
    if (selectedTokens.size === 0) return;

    try {
      const tokenIds = Array.from(selectedTokens);
      const tokenDetails = await coingeckoApi.getTokenPrices(tokenIds);

      tokenDetails.forEach((token) => {
        dispatch(addTokenToWatchlist(token));
      });

      setSelectedTokens(new Set());
      onClose();
    } catch (error) {
      console.error("Failed to add tokens:", error);
    }
  };

  const handleClose = () => {
    setSearchQuery("");
    setSearchResults([]);
    setSelectedTokens(new Set());
    onClose();
  };

  const TokenRow: React.FC<{
    token: SearchResult;
    isSelected: boolean;
    onSelect: (id: string) => void;
  }> = ({ token, isSelected, onSelect }) => (
    <div
      onClick={() => onSelect(token.id)}
      className={`token-row ${isSelected ? "selected" : ""}`}
    >
      <div className="token-info">
        <img
          src={token.large}
          alt={token.name}
          className="token-image"
          onError={(e) => {
            (
              e.target as HTMLImageElement
            ).src = `https://via.placeholder.com/24x24/374151/ffffff?text=${token.symbol[0]}`;
          }}
        />
        <span className="token-name">
          {token.name} ({token.symbol.toUpperCase()})
        </span>
      </div>

      <div className="token-controls">
        {isSelected && (
          <img src={starIcon} alt="Selected" className="star-icon" />
        )}
        {isSelected ? (
          <img src={checkCircleIcon} alt="Selected" className="check-circle" />
        ) : (
          <div className="radio-button" />
        )}
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={handleClose} />

      <div className="modal-container">
        {/* Search */}
        <div className="modal-search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search tokens (e.g., ETH, SOL)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {isSearching && <Loader2 className="search-loading" />}
          </div>
        </div>

        {/* Content */}
        <div className="modal-content">
          {searchQuery.trim() ? (
            <div className="content-section">
              <div className="section-header">
                <h3 className="section-title">Search Results</h3>
              </div>
              {isSearching ? (
                <div className="loading-container">
                  <Loader2 className="loading-spinner" />
                  <span className="loading-text">Searching...</span>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="token-list">
                  {searchResults.map((token) => (
                    <TokenRow
                      key={token.id}
                      token={token}
                      isSelected={selectedTokens.has(token.id)}
                      onSelect={handleTokenSelect}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p className="empty-text">
                    No tokens found for "{searchQuery}"
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="content-section">
              <div className="section-header">
                <h3 className="section-title">Trending</h3>
              </div>

              {isLoadingTrending ? (
                <div className="loading-container">
                  <Loader2 className="loading-spinner" />
                  <span className="loading-text">
                    Loading trending tokens...
                  </span>
                </div>
              ) : trendingTokens.length > 0 ? (
                <div className="token-list">
                  {trendingTokens.map((token) => (
                    <TokenRow
                      key={token.id}
                      token={token}
                      isSelected={selectedTokens.has(token.id)}
                      onSelect={handleTokenSelect}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p className="empty-text">No trending tokens available</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button
            onClick={handleAddTokens}
            disabled={selectedTokens.size === 0}
            className="footer-button add-button"
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTokenModal;
