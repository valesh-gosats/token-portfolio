import type { WatchlistToken } from '../store/slices/portfolioSlice'

const STORAGE_KEYS = {
  WATCHLIST: 'token-portfolio-watchlist',
  HOLDINGS: 'token-portfolio-holdings',
  USER_CHANGES: 'token-portfolio-user-changes',
} as const

export const storage = {
  saveWatchlist: (watchlist: WatchlistToken[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist))
    } catch (error) {
      console.error('Error saving watchlist to localStorage:', error)
    }
  },

  loadWatchlist: (): WatchlistToken[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.WATCHLIST)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error('Error loading watchlist from localStorage:', error)
      return []
    }
  },

  saveHoldings: (holdings: Record<string, number>) => {
    try {
      localStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify(holdings))
    } catch (error) {
      console.error('Error saving holdings to localStorage:', error)
    }
  },

  loadHoldings: (): Record<string, number> => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.HOLDINGS)
      return stored ? JSON.parse(stored) : {}
    } catch (error) {
      console.error('Error loading holdings from localStorage:', error)
      return {}
    }
  },

  markUserChanges: () => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_CHANGES, 'true')
    } catch (error) {
      console.error('Error marking user changes:', error)
    }
  },

  hasUserChanges: (): boolean => {
    try {
      return localStorage.getItem(STORAGE_KEYS.USER_CHANGES) === 'true'
    } catch (error) {
      console.error('Error checking user changes:', error)
      return false
    }
  },

  clearAll: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.WATCHLIST)
      localStorage.removeItem(STORAGE_KEYS.HOLDINGS)
      localStorage.removeItem(STORAGE_KEYS.USER_CHANGES)
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  },
}