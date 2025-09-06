import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useAppSelector } from "../store/hooks";
import { formatCurrency } from "../utils/format";
import "./Portfolio.css";

const COLORS = [
  "#8B5CF6",
  "#F59E0B",
  "#06B6D4",
  "#10B981",
  "#F97316",
  "#EF4444",
];

const Portfolio: React.FC = () => {
  const { watchlist, totalValue, lastUpdated } = useAppSelector(
    (state) => state.portfolio
  );

  const chartData = watchlist
    .filter((token) => token.holdings > 0)
    .slice(0, 6)
    .map((token, index) => ({
      name: token.symbol.toUpperCase(),
      fullName: token.name,
      value: token.value || token.holdings * token.current_price,
      percentage:
        totalValue > 0
          ? ((token.value || token.holdings * token.current_price) /
              totalValue) *
            100
          : 0,
      color: COLORS[index % COLORS.length],
    }))
    .sort((a, b) => b.value - a.value);

  const displayData = chartData;
  const displayTotal = totalValue;

  return (
    <div className="portfolio-container">
      {/* Portfolio Total Card */}
      <div className="portfolio-total-card">
        <div>
          <h2 className="portfolio-total-title">Portfolio Total</h2>
          <div className="portfolio-total-amount">
            {formatCurrency(displayTotal)}
          </div>
        </div>
        {lastUpdated && (
          <p className="portfolio-last-updated">Last updated: {lastUpdated}</p>
        )}
      </div>

      {/* Donut Chart */}
      <div className="portfolio-chart-card">
        <h3 className="portfolio-total-title">Portfolio Total</h3>

        <div className="portfolio-chart-content">
          {/* Chart */}
          <div className="portfolio-chart-container">
            {displayData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={displayData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {displayData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="portfolio-empty-chart">
                <div className="portfolio-empty-content">
                  <div className="portfolio-empty-icon">📊</div>
                  <h4 style={{ color: "#9CA3AF", fontSize: "16px", fontWeight: "500", margin: "8px 0 4px 0", textAlign: "center" }}>
                    No Portfolio Data
                  </h4>
                  <p style={{ color: "#6B7280", fontSize: "14px", textAlign: "center", margin: "0", lineHeight: "1.4" }}>
                    Add tokens and set holdings to see your portfolio breakdown
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="portfolio-legend">
            {displayData.map((item) => (
              <div key={item.name} className="portfolio-legend-item">
                <div className="portfolio-legend-label">
                  <span
                    className="portfolio-legend-name"
                    style={{ color: item.color }}
                  >
                    {item.fullName || item.name} ({item.name})
                  </span>
                </div>
                <span className="portfolio-legend-percentage">
                  {item.percentage
                    ? `${item.percentage.toFixed(1)}%`
                    : `${(
                        (item.value /
                          displayData.reduce((sum, d) => sum + d.value, 0)) *
                        100
                      ).toFixed(1)}%`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
