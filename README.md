# Token Portfolio

A modern, responsive token portfolio tracker built with React, TypeScript, and Tailwind CSS. Track your crypto holdings, view portfolio analytics, and manage your watchlist with real-time price updates from CoinGecko.

## Features

### 📊 Portfolio Dashboard
- **Portfolio Total Card**: Real-time portfolio value with last updated timestamp
- **Interactive Donut Chart**: Visual breakdown of your portfolio by asset allocation
- **Color-coded Legend**: Easy-to-read portfolio composition with percentages

### 📈 Watchlist Management
- **Real-time Price Tracking**: Live prices with 24h percentage changes
- **Sparkline Charts**: 7-day price trend visualizations
- **Editable Holdings**: Click to edit and track your token holdings
- **Portfolio Values**: Automatic calculation of holdings × current price

### 🔍 Token Discovery
- **Search Functionality**: Find any token using CoinGecko's extensive database
- **Trending Tokens**: Discover popular tokens with built-in trending section
- **Multi-select Interface**: Add multiple tokens to your watchlist at once

### 💾 Data Persistence
- **localStorage Integration**: Your watchlist and holdings persist between sessions
- **Auto-save**: Changes are automatically saved as you make them

### 🔗 Wallet Integration
- **RainbowKit Integration**: Connect your wallet with multiple provider support
- **Wallet Status Display**: Shows connected wallet address in header

### 📱 Responsive Design
- **Mobile-First**: Optimized for mobile devices with touch-friendly interfaces
- **Desktop Enhanced**: Full-featured desktop experience with table view
- **Adaptive Layouts**: Seamless experience across all screen sizes

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Wallet Connection**: wagmi, RainbowKit
- **Data Fetching**: Axios, TanStack Query
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20.19+ (recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/token-portfolio.git
cd token-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Configure wallet connection:
   - Get a WalletConnect Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com)
   - Update `src/config/wagmi.ts` with your project ID

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

## Configuration

### Wallet Connection

Update the WalletConnect project ID in `src/config/wagmi.ts`:

```typescript
export const config = getDefaultConfig({
  appName: 'Token Portfolio',
  projectId: 'YOUR_PROJECT_ID', // Replace with your project ID
  chains: [mainnet, polygon, optimism, arbitrum, base],
  ssr: false,
})
```

### API Configuration

The app uses CoinGecko's free API. For production use, consider:
- Rate limiting (current: 10-50 calls/minute)
- Upgrading to CoinGecko Pro for higher limits
- Adding your API key in `src/services/coingecko.ts`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Deploy with default settings

### Netlify

1. Build the project: `npm run build`
2. Drag and drop `dist` folder to Netlify
3. Configure redirects for SPA routing

## Project Structure

```
src/
├── components/          # React components
├── store/              # Redux store
├── services/           # API services
├── utils/              # Utility functions
├── config/             # Configuration files
└── data/               # Static data
```

## License

This project is licensed under the MIT License.

## Acknowledgments

- [CoinGecko](https://coingecko.com) for providing cryptocurrency data
- [RainbowKit](https://rainbowkit.com) for wallet connection infrastructure
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
