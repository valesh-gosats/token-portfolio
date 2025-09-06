import React, { useState, useRef, useEffect } from "react";
import { RefreshCw, Plus, MoreHorizontal, Trash2, Edit3 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  updateTokenHoldings,
  removeTokenFromWatchlist,
} from "../store/slices/portfolioSlice";
import { formatCurrency, formatPercentage } from "../utils/format";
import Sparkline from "./Sparkline";
import starIcon from "../assets/star.png";
import "./Watchlist.css";

interface WatchlistProps {
  onAddToken: () => void;
  onRefresh: () => void;
}

const Watchlist: React.FC<WatchlistProps> = ({ onAddToken, onRefresh }) => {
  const dispatch = useAppDispatch();
  const { watchlist, isLoading } = useAppSelector((state) => state.portfolio);
  const [editingHoldings, setEditingHoldings] = useState<string | null>(null);
  const [tempHoldings, setTempHoldings] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 });
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const tokensPerPage = 10;

  const paginatedTokens = watchlist.slice(
    (currentPage - 1) * tokensPerPage,
    currentPage * tokensPerPage
  );

  const totalPages = Math.ceil(watchlist.length / tokensPerPage);

  // Adjust current page if it becomes invalid after watchlist changes
  useEffect(() => {
    const newTotalPages = Math.ceil(watchlist.length / tokensPerPage);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages);
    }
  }, [watchlist.length, currentPage, tokensPerPage]);

  const handleHoldingsEdit = (tokenId: string, currentHoldings: number) => {
    setEditingHoldings(tokenId);
    setTempHoldings(currentHoldings);
    setOpenMenuId(null);
  };

  const handleHoldingsSave = (tokenId: string) => {
    dispatch(updateTokenHoldings({ id: tokenId, holdings: tempHoldings }));
    setEditingHoldings(null);
  };

  const handleHoldingsCancel = () => {
    setEditingHoldings(null);
    setTempHoldings(0);
  };

  const handleRemoveToken = (tokenId: string) => {
    dispatch(removeTokenFromWatchlist(tokenId));
    setOpenMenuId(null);
  };

  const handleMenuToggle = (tokenId: string) => {
    if (openMenuId === tokenId) {
      setOpenMenuId(null);
      return;
    }

    const button = buttonRefs.current[tokenId];
    if (button) {
      const rect = button.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      });
    }
    setOpenMenuId(tokenId);
  };

  const getSparklineColor = (sparklineData: number[]) => {
    if (!sparklineData || sparklineData.length < 2) return "#9CA3AF";
    
    const firstPrice = sparklineData[0];
    const lastPrice = sparklineData[sparklineData.length - 1];
    const change = lastPrice - firstPrice;
    
    return change >= 0 ? "#10B981" : "#EF4444";
  };

  return (
    <div className="watchlist-container">
      {/* Header */}
      <div className="watchlist-header">
        <h2 className="watchlist-title-container">
          <img
            src={starIcon}
            alt="Star"
            style={{ width: "20px", height: "20px" }}
          />
          <p className="watchlist-title">Watchlist</p>
        </h2>

        <div className="watchlist-actions">
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="action-button refresh-button"
          >
            <RefreshCw style={{ width: "16px", height: "16px" }} />
            <span>Refresh Prices</span>
          </button>

          <button onClick={onAddToken} className="action-button add-button">
            <Plus style={{ width: "16px", height: "16px" }} />
            <span>Add Token</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="desktop-table">
        {watchlist.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Plus
                style={{ width: "32px", height: "32px", color: "#6B7280" }}
              />
            </div>
            <h3 className="empty-title">No tokens in watchlist</h3>
            <p className="empty-description">
              Add some tokens to start tracking your portfolio
            </p>
            <button onClick={onAddToken} className="empty-button">
              Add Your First Token
            </button>
          </div>
        ) : (
          <>
            <table className="watchlist-table">
              <thead className="table-header">
                <tr>
                  <th>Token</th>
                  <th>Price</th>
                  <th>24h %</th>
                  <th>Sparkline (7d)</th>
                  <th>Holdings</th>
                  <th>Value</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {paginatedTokens.map((token) => (
                  <tr key={token.id} className="table-row">
                    <td className="table-cell">
                      <div className="token-info">
                        <img
                          src={token.image}
                          alt={token.name}
                          className="token-image"
                          onError={(e) => {
                            (
                              e.target as HTMLImageElement
                            ).src = `https://via.placeholder.com/40x40/374151/ffffff?text=${token.symbol[0]}`;
                          }}
                        />
                        <div className="token-details">
                          <h3>{token.name}</h3>
                          <p>({token.symbol.toUpperCase()})</p>
                        </div>
                      </div>
                    </td>

                    <td className="table-cell">
                      <span className="price-text">
                        {formatCurrency(token.current_price)}
                      </span>
                    </td>

                    <td className="table-cell">
                      <span
                        className="price-text"
                        style={{ color: "#A1A1AA" }}
                      >
                        {formatPercentage(token.price_change_percentage_24h)}
                      </span>
                    </td>

                    <td className="table-cell">
                      <Sparkline
                        data={token.sparkline_in_7d?.price || []}
                        color={getSparklineColor(
                          token.sparkline_in_7d?.price || []
                        )}
                        width={80}
                        height={24}
                      />
                    </td>

                    <td className="table-cell">
                      {editingHoldings === token.id ? (
                        <div className="holdings-container">
                          <input
                            type="number"
                            value={tempHoldings}
                            onChange={(e) =>
                              setTempHoldings(parseFloat(e.target.value) || 0)
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleHoldingsSave(token.id);
                              } else if (e.key === 'Escape') {
                                handleHoldingsCancel();
                              }
                            }}
                            onBlur={() => handleHoldingsSave(token.id)}
                            className="holdings-input"
                            step="0.01"
                            min="0"
                            autoFocus
                          />
                          <button
                            onClick={() => handleHoldingsSave(token.id)}
                            style={{
                              background: "#A9E851",
                              color: "black",
                              border: "none",
                              padding: "4px 8px",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() =>
                            handleHoldingsEdit(token.id, token.holdings)
                          }
                          style={{
                            background: "none",
                            border: "none",
                            color: "#9CA3AF",
                            cursor: "pointer",
                          }}
                        >
                          {token.holdings.toFixed(4)}
                        </button>
                      )}
                    </td>

                    <td className="table-cell">
                      <span className="price-text">
                        {formatCurrency(token.value)}
                      </span>
                    </td>

                    <td className="table-cell">
                      <div style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}>
                        <button
                          ref={(el) => {
                            buttonRefs.current[token.id] = el;
                          }}
                          onClick={() => handleMenuToggle(token.id)}
                          className="menu-button"
                        >
                          <MoreHorizontal
                            style={{ width: "16px", height: "16px" }}
                          />
                        </button>

                        {openMenuId === token.id && (
                          <div
                            style={{
                              position: "fixed",
                              right: `${dropdownPosition.right}px`,
                              top: `${dropdownPosition.top}px`,
                              backgroundColor: "#27272A",
                              borderRadius: "8px",
                              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.1)",
                              zIndex: 1000,
                              minWidth: "140px",
                              overflow: "hidden",
                            }}
                          >
                            <button
                              onClick={() =>
                                handleHoldingsEdit(token.id, token.holdings)
                              }
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                width: "100%",
                                padding: "8px 12px",
                                background: "none",
                                border: "none",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                                color: "#9CA3AF",
                                cursor: "pointer",
                                transition: "background-color 0.2s",
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  "#374151")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  "transparent")
                              }
                            >
                              <Edit3
                                style={{ width: "16px", height: "16px" }}
                              />
                              <span style={{ fontSize: "14px" }}>
                                Edit Holdings
                              </span>
                            </button>
                            <button
                              onClick={() => handleRemoveToken(token.id)}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                width: "100%",
                                padding: "8px 12px",
                                background: "none",
                                border: "none",
                                color: "#EF4444",
                                cursor: "pointer",
                                transition: "background-color 0.2s",
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  "#374151")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  "transparent")
                              }
                            >
                              <Trash2
                                style={{ width: "16px", height: "16px" }}
                              />
                              <span style={{ fontSize: "14px" }}>Remove</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination-container">
                <div className="pagination-info">
                  {(currentPage - 1) * tokensPerPage + 1} —{" "}
                  {Math.min(currentPage * tokensPerPage, watchlist.length)} of{" "}
                  {watchlist.length} results
                </div>
                <div className="pagination-controls">
                  <span
                    className="pagination-info"
                    style={{
                      fontSize: "14px",
                      color: "#A1A1AA",
                      marginRight: "16px",
                    }}
                  >
                    {currentPage} of {totalPages} pages
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className="pagination-button"
                  >
                    Prev
                  </button>

                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="pagination-button"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="mobile-cards">
        {paginatedTokens.map((token) => (
          <div key={token.id} className="mobile-card">
            <div className="mobile-card-header">
              <div className="mobile-card-info">
                <img
                  src={token.image}
                  alt={token.name}
                  className="token-image"
                  onError={(e) => {
                    (
                      e.target as HTMLImageElement
                    ).src = `https://via.placeholder.com/40x40/374151/ffffff?text=${token.symbol[0]}`;
                  }}
                />
                <div>
                  <h3 className="mobile-card-name">{token.name}</h3>
                  <p className="mobile-card-symbol">
                    {token.symbol.toUpperCase()}
                  </p>
                </div>
              </div>

              <div style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}>
                <button
                  onClick={() =>
                    setOpenMenuId(openMenuId === token.id ? null : token.id)
                  }
                  className="menu-button"
                >
                  <MoreHorizontal style={{ width: "16px", height: "16px" }} />
                </button>

                {openMenuId === token.id && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "32px",
                      backgroundColor: "#27272A",
                      borderRadius: "8px",
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.1)",
                      zIndex: 1000,
                      minWidth: "140px",
                      overflow: "hidden",
                    }}
                  >
                    <button
                      onClick={() =>
                        handleHoldingsEdit(token.id, token.holdings)
                      }
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        width: "100%",
                        padding: "8px 12px",
                        background: "none",
                        border: "none",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                        color: "#9CA3AF",
                        cursor: "pointer",
                        transition: "background-color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#374151")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <Edit3 style={{ width: "16px", height: "16px" }} />
                      <span style={{ fontSize: "14px" }}>Edit Holdings</span>
                    </button>
                    <button
                      onClick={() => handleRemoveToken(token.id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        width: "100%",
                        padding: "8px 12px",
                        background: "none",
                        border: "none",
                        color: "#EF4444",
                        cursor: "pointer",
                        transition: "background-color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#374151")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <Trash2 style={{ width: "16px", height: "16px" }} />
                      <span style={{ fontSize: "14px" }}>Remove</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="mobile-card-details">
              <div>
                <p className="mobile-card-price">Price</p>
                <p className={`mobile-card-change price-text`}>
                  {formatCurrency(token.current_price)}
                </p>
              </div>
              <div>
                <p className="mobile-card-price">24h %</p>
                <p
                  className="mobile-card-change"
                  style={{ color: "#A1A1AA" }}
                >
                  {formatPercentage(token.price_change_percentage_24h)}
                </p>
              </div>
            </div>

            <div style={{ marginTop: "12px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <div>
                  <p className="mobile-card-price">Holdings</p>
                  <p className="mobile-card-amount">
                    {token.holdings.toFixed(4)}
                  </p>
                </div>
                <div className="mobile-card-holdings">
                  <p className="mobile-card-value">Value</p>
                  <p className="mobile-card-amount">
                    {formatCurrency(token.value)}
                  </p>
                </div>
              </div>

              <div>
                <p className="mobile-card-price">7d Chart</p>
                <Sparkline
                  data={token.sparkline_in_7d?.price || []}
                  color={getSparklineColor(token.sparkline_in_7d?.price || [])}
                  width={200}
                  height={40}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Click outside to close menu */}
      {openMenuId && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 5,
          }}
          onClick={() => setOpenMenuId(null)}
        />
      )}
    </div>
  );
};

export default Watchlist;
