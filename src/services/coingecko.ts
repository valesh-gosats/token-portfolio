import axios from "axios";
import type { Token } from "../store/slices/portfolioSlice";

const BASE_URL = "https://api.coingecko.com/api/v3";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export interface CoinGeckoToken {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  sparkline_in_7d: {
    price: number[];
  };
}

export interface SearchResult {
  id: string;
  name: string;
  symbol: string;
  large: string;
}

export const coingeckoApi = {
  async getTrendingTokens(): Promise<SearchResult[]> {
    try {
      const response = await api.get("/search/trending");
      return response.data.coins.slice(0, 15).map((coin: any) => ({
        id: coin.item.id,
        name: coin.item.name,
        symbol: coin.item.symbol,
        large: coin.item.large,
      }));
    } catch (error) {
      console.error("Error fetching trending tokens:", error);
      throw error;
    }
  },

  async searchTokens(query: string): Promise<SearchResult[]> {
    try {
      const response = await api.get(
        `/search?query=${encodeURIComponent(query)}`
      );
      return response.data.coins.slice(0, 20).map((coin: any) => ({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        large: coin.large || coin.thumb,
      }));
    } catch (error) {
      console.error("Error searching tokens:", error);
      throw error;
    }
  },

  async getTokenPrices(tokenIds: string[]): Promise<Token[]> {
    if (tokenIds.length === 0) return [];

    try {
      const response = await api.get("/coins/markets", {
        params: {
          vs_currency: "usd",
          ids: tokenIds.join(","),
          order: "market_cap_desc",
          per_page: 100,
          page: 1,
          sparkline: true,
          price_change_percentage: "24h",
        },
      });

      return response.data.map((coin: CoinGeckoToken) => ({
        id: coin.id,
        symbol: coin.symbol,
        name: coin.name,
        image: coin.image,
        current_price: coin.current_price,
        price_change_percentage_24h: coin.price_change_percentage_24h,
        sparkline_in_7d: coin.sparkline_in_7d,
      }));
    } catch (error) {
      console.error("Error fetching token prices:", error);
      throw error;
    }
  },

  async getTokenDetails(tokenId: string): Promise<Token> {
    try {
      const response = await api.get(`/coins/${tokenId}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
          sparkline: true,
        },
      });

      const coin = response.data;
      return {
        id: coin.id,
        symbol: coin.symbol,
        name: coin.name,
        image: coin.image.large,
        current_price: coin.market_data.current_price.usd,
        price_change_percentage_24h:
          coin.market_data.price_change_percentage_24h,
        sparkline_in_7d: coin.market_data.sparkline_7d,
      };
    } catch (error) {
      console.error("Error fetching token details:", error);
      throw error;
    }
  },
};
