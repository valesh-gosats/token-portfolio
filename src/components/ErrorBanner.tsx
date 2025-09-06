import React from 'react'
import { AlertCircle, X } from 'lucide-react'

interface ErrorBannerProps {
  error: string
  onDismiss: () => void
}

const ErrorBanner: React.FC<ErrorBannerProps> = ({ error, onDismiss }) => {
  return (
    <div style={{ backgroundColor: 'rgba(127, 29, 29, 0.2)', border: '1px solid #991b1b', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <AlertCircle style={{ width: '20px', height: '20px', color: '#f87171', flexShrink: 0 }} />
          <p style={{ color: '#f87171', fontSize: '14px', margin: 0 }}>{error}</p>
        </div>
        <button
          onClick={onDismiss}
          style={{ color: '#f87171', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#fca5a5'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#f87171'}
        >
          <X style={{ width: '16px', height: '16px' }} />
        </button>
      </div>
    </div>
  )
}

export default ErrorBanner