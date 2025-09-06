import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { storage } from '../../utils/storage'

export interface Token {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  price_change_percentage_24h: number
  sparkline_in_7d: {
    price: number[]
  }
}

export interface WatchlistToken extends Token {
  holdings: number
  value: number
}

interface PortfolioState {
  watchlist: WatchlistToken[]
  totalValue: number
  isLoading: boolean
  error: string | null
  lastUpdated: string | null
}

const initialState: PortfolioState = {
  watchlist: [],
  totalValue: 0,
  isLoading: false,
  error: null,
  lastUpdated: null,
}

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setWatchlist: (state, action: PayloadAction<WatchlistToken[]>) => {
      state.watchlist = action.payload
      state.totalValue = action.payload.reduce((sum, token) => sum + token.value, 0)
      state.lastUpdated = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).toUpperCase()
    },
    addTokenToWatchlist: (state, action: PayloadAction<Token>) => {
      const token = action.payload
      const watchlistToken: WatchlistToken = {
        ...token,
        holdings: 0,
        value: 0,
      }
      state.watchlist.push(watchlistToken)
      storage.saveWatchlist(state.watchlist)
    },
    removeTokenFromWatchlist: (state, action: PayloadAction<string>) => {
      state.watchlist = state.watchlist.filter(token => token.id !== action.payload)
      state.totalValue = state.watchlist.reduce((sum, token) => sum + token.value, 0)
      storage.saveWatchlist(state.watchlist)
    },
    updateTokenHoldings: (state, action: PayloadAction<{ id: string; holdings: number }>) => {
      const { id, holdings } = action.payload
      const token = state.watchlist.find(t => t.id === id)
      if (token) {
        token.holdings = holdings
        token.value = holdings * token.current_price
        state.totalValue = state.watchlist.reduce((sum, token) => sum + token.value, 0)
        storage.saveWatchlist(state.watchlist)
      }
    },
    updateTokenPrices: (state, action: PayloadAction<Token[]>) => {
      const updatedTokens = action.payload
      state.watchlist = state.watchlist.map(watchlistToken => {
        const updatedToken = updatedTokens.find(t => t.id === watchlistToken.id)
        if (updatedToken) {
          return {
            ...watchlistToken,
            ...updatedToken,
            value: watchlistToken.holdings * updatedToken.current_price,
          }
        }
        return watchlistToken
      })
      state.totalValue = state.watchlist.reduce((sum, token) => sum + token.value, 0)
      state.lastUpdated = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).toUpperCase()
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const {
  setWatchlist,
  addTokenToWatchlist,
  removeTokenFromWatchlist,
  updateTokenHoldings,
  updateTokenPrices,
  setLoading,
  setError,
} = portfolioSlice.actions

export default portfolioSlice.reducer