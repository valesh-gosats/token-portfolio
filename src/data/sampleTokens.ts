import type { WatchlistToken } from '../store/slices/portfolioSlice'

export const sampleTokens: WatchlistToken[] = [
  {
    id: 'ethereum',
    symbol: 'eth',
    name: 'Ethereum',
    image: 'https://coin-images.coingecko.com/coins/images/279/large/ethereum.png',
    current_price: 3250.67,
    price_change_percentage_24h: 2.30,
    sparkline_in_7d: {
      price: [3100, 3150, 3200, 3180, 3220, 3250, 3280, 3270, 3240, 3250, 3260, 3250]
    },
    holdings: 0.65,
    value: 0.65 * 3250.67
  },
  {
    id: 'bitcoin',
    symbol: 'btc',
    name: 'Bitcoin',
    image: 'https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png',
    current_price: 65432.10,
    price_change_percentage_24h: -1.20,
    sparkline_in_7d: {
      price: [66000, 65800, 65500, 65200, 64800, 64900, 65100, 65300, 65400, 65600, 65500, 65432]
    },
    holdings: 0.1,
    value: 0.1 * 65432.10
  },
  {
    id: 'solana',
    symbol: 'sol',
    name: 'Solana',
    image: 'https://coin-images.coingecko.com/coins/images/4128/large/solana.png',
    current_price: 98.45,
    price_change_percentage_24h: 4.70,
    sparkline_in_7d: {
      price: [92, 94, 96, 95, 97, 98, 99, 98.5, 97.8, 98.2, 98.8, 98.45]
    },
    holdings: 15,
    value: 15 * 98.45
  },
  {
    id: 'dogecoin',
    symbol: 'doge',
    name: 'Dogecoin',
    image: 'https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png',
    current_price: 0.08,
    price_change_percentage_24h: 2.30,
    sparkline_in_7d: {
      price: [0.075, 0.076, 0.078, 0.079, 0.080, 0.081, 0.082, 0.081, 0.080, 0.079, 0.080, 0.08]
    },
    holdings: 10000,
    value: 10000 * 0.08
  },
  {
    id: 'cardano',
    symbol: 'ada',
    name: 'Cardano',
    image: 'https://coin-images.coingecko.com/coins/images/975/large/cardano.png',
    current_price: 0.45,
    price_change_percentage_24h: -0.80,
    sparkline_in_7d: {
      price: [0.47, 0.46, 0.45, 0.44, 0.43, 0.44, 0.45, 0.46, 0.45, 0.44, 0.45, 0.45]
    },
    holdings: 1200,
    value: 1200 * 0.45
  },
  {
    id: 'polkadot',
    symbol: 'dot',
    name: 'Polkadot',
    image: 'https://coin-images.coingecko.com/coins/images/12171/large/polkadot.png',
    current_price: 7.85,
    price_change_percentage_24h: 3.20,
    sparkline_in_7d: {
      price: [7.2, 7.4, 7.6, 7.5, 7.7, 7.8, 8.0, 7.9, 7.8, 7.7, 7.8, 7.85]
    },
    holdings: 50,
    value: 50 * 7.85
  },
  {
    id: 'chainlink',
    symbol: 'link',
    name: 'Chainlink',
    image: 'https://coin-images.coingecko.com/coins/images/877/large/chainlink-new-logo.png',
    current_price: 14.25,
    price_change_percentage_24h: 1.80,
    sparkline_in_7d: {
      price: [13.8, 14.0, 14.2, 14.1, 14.3, 14.4, 14.5, 14.3, 14.2, 14.1, 14.2, 14.25]
    },
    holdings: 25,
    value: 25 * 14.25
  },
  {
    id: 'avalanche-2',
    symbol: 'avax',
    name: 'Avalanche',
    image: 'https://coin-images.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png',
    current_price: 32.45,
    price_change_percentage_24h: 2.90,
    sparkline_in_7d: {
      price: [30.5, 31.0, 31.8, 32.0, 32.2, 32.5, 32.8, 32.6, 32.4, 32.3, 32.4, 32.45]
    },
    holdings: 12,
    value: 12 * 32.45
  },
  {
    id: 'polygon',
    symbol: 'matic',
    name: 'Polygon',
    image: 'https://coin-images.coingecko.com/coins/images/4713/large/matic-token-icon.png',
    current_price: 0.95,
    price_change_percentage_24h: -1.50,
    sparkline_in_7d: {
      price: [0.98, 0.97, 0.96, 0.94, 0.93, 0.94, 0.95, 0.96, 0.95, 0.94, 0.95, 0.95]
    },
    holdings: 800,
    value: 800 * 0.95
  },
  {
    id: 'uniswap',
    symbol: 'uni',
    name: 'Uniswap',
    image: 'https://coin-images.coingecko.com/coins/images/12504/large/uniswap-uni.png',
    current_price: 8.75,
    price_change_percentage_24h: 4.20,
    sparkline_in_7d: {
      price: [8.2, 8.4, 8.6, 8.5, 8.7, 8.8, 9.0, 8.9, 8.8, 8.7, 8.8, 8.75]
    },
    holdings: 40,
    value: 40 * 8.75
  },
  {
    id: 'litecoin',
    symbol: 'ltc',
    name: 'Litecoin',
    image: 'https://coin-images.coingecko.com/coins/images/2/large/litecoin.png',
    current_price: 89.50,
    price_change_percentage_24h: -0.60,
    sparkline_in_7d: {
      price: [92, 91, 90, 89, 88, 89, 90, 91, 90, 89, 90, 89.50]
    },
    holdings: 5,
    value: 5 * 89.50
  }
]