import React from 'react'
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts'

interface SparklineProps {
  data: number[]
  color: string
  width?: number
  height?: number
}

const Sparkline: React.FC<SparklineProps> = ({ 
  data, 
  color, 
  width = 80, 
  height = 40 
}) => {
  if (!data || data.length === 0) {
    return (
      <div 
        style={{ 
          width, 
          height, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          backgroundColor: '#1f2937', 
          borderRadius: '4px' 
        }}
      >
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>—</div>
      </div>
    )
  }

  const chartData = data.map((value, index) => ({ 
    index, 
    value: value || 0 
  }))

  // Calculate min and max for better scaling
  const values = data.filter(v => v != null && v > 0)
  const minValue = Math.min(...values)
  const maxValue = Math.max(...values)
  const range = maxValue - minValue
  
  // Create a much tighter domain to amplify minor fluctuations
  const padding = range * 0.05 // 5% padding for even tighter scaling
  const domainMin = minValue - padding
  const domainMax = maxValue + padding

  return (
    <div style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 1, right: 1, left: 1, bottom: 1 }}>
          <YAxis 
            hide 
            domain={[domainMin, domainMax]}
          />
          <Line
            type="linear"
            dataKey="value"
            stroke={color}
            strokeWidth={1}
            dot={false}
            activeDot={false}
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default Sparkline