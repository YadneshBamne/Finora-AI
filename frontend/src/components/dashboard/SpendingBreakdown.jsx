import React from 'react';
import Card from '../common/Card';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

const SpendingBreakdown = ({ categoryData, summary }) => {
  if (!categoryData || !categoryData.categories) {
    return null;
  }

  const chartData = Object.entries(categoryData.categories)
    .map(([category, amount]) => ({
      name: category.charAt(0).toUpperCase() + category.slice(1),
      value: amount,
      percentage: summary?.total_spent ? (amount / summary.total_spent * 100) : 0,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  if (chartData.length === 0) {
    return null;
  }

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Spending Breakdown
      </h3>

      <div className="space-y-3">
        {chartData.map((item, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                />
                <span className="font-medium text-gray-900">{item.name}</span>
              </div>
              <span className="font-bold text-gray-900">
                {formatCurrency(item.value)}
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: COLORS[idx % COLORS.length],
                }}
              />
            </div>
            
            <p className="text-xs text-gray-500 text-right">
              {item.percentage.toFixed(1)}% of total spending
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SpendingBreakdown;
