import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import walletIcon from "./assets/wallet.png";
import {
  setWatchlist,
  updateTokenPrices,
  setLoading,
  setError,
} from "./store/slices/portfolioSlice";
import { coingeckoApi } from "./services/coingecko";
import { storage } from "./utils/storage";
import Header from "./components/Header";
import Portfolio from "./components/Portfolio";
import Watchlist from "./components/Watchlist";
import AddTokenModal from "./components/AddTokenModal";
import ErrorBanner from "./components/ErrorBanner";

function App() {
  useAccount();
  const dispatch = useAppDispatch();
  const { watchlist, error } = useAppSelector((state) => state.portfolio);
  const [isAddTokenModalOpen, setIsAddTokenModalOpen] = useState(false);

  useEffect(() => {
    // Simply load whatever is in localStorage (empty array if nothing)
    const storedWatchlist = storage.loadWatchlist();
    dispatch(setWatchlist(storedWatchlist));
  }, [dispatch]);


  const refreshPrices = async () => {
    if (watchlist.length === 0) return;

    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const tokenIds = watchlist.map((token) => token.id);
      const updatedTokens = await coingeckoApi.getTokenPrices(tokenIds);
      dispatch(updateTokenPrices(updatedTokens));
    } catch (error) {
      console.error("Failed to refresh prices:", error);
      dispatch(setError("Failed to refresh prices. Please try again later."));
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    const interval = setInterval(refreshPrices, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, [watchlist]);

  return (
    <div style={{ minHeight: "100vh", color: "white" }}>
      <Header
        connectButton={
          <ConnectButton.Custom>
            {({ account, chain, openConnectModal, mounted }) => {
              const connected = mounted && account && chain;

              if (!connected) {
                return (
                  <button
                    onClick={openConnectModal}
                    type="button"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      background: "#A9E851",
                      color: "black",
                      border: "none",
                      borderRadius: "100px",
                      padding: "8px 16px",
                      cursor: "pointer",
                      fontWeight: "500",
                      fontSize: "14px",
                    }}
                  >
                    <img
                      src={walletIcon}
                      alt="Wallet"
                      style={{ width: "16px", height: "16px" }}
                    />
                    Connect Wallet
                  </button>
                );
              }

              return <ConnectButton />;
            }}
          </ConnectButton.Custom>
        }
      />

      <main>
        {error && (
          <ErrorBanner
            error={error}
            onDismiss={() => dispatch(setError(null))}
          />
        )}

        <div>
          <div>
            <Portfolio />
          </div>

          <div>
            <Watchlist
              onAddToken={() => setIsAddTokenModalOpen(true)}
              onRefresh={refreshPrices}
            />
          </div>
        </div>
      </main>

      <AddTokenModal
        isOpen={isAddTokenModalOpen}
        onClose={() => setIsAddTokenModalOpen(false)}
      />
    </div>
  );
}

export default App;
