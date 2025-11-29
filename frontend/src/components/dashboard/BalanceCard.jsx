import React from 'react';
import Card from '../common/Card';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

const BalanceCard = ({ summary }) => {
  if (!summary) {
    return (
      <Card>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-10 bg-gray-200 rounded w-1/2"></div>
        </div>
      </Card>
    );
  }

  const net = summary.net || 0;
  const isPositive = net >= 0;

  return (
    <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="h-5 w-5 opacity-80" />
            <p className="text-blue-100 text-sm font-medium">Net Balance (30 days)</p>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            {formatCurrency(Math.abs(net))}
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-blue-200 text-xs mb-1">Income</p>
              <p className="text-lg font-semibold flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                {formatCurrency(summary.total_income || 0)}
              </p>
            </div>
            <div>
              <p className="text-blue-200 text-xs mb-1">Spending</p>
              <p className="text-lg font-semibold flex items-center gap-1">
                <TrendingDown className="h-4 w-4" />
                {formatCurrency(summary.total_spent || 0)}
              </p>
            </div>
          </div>
        </div>
        
        <div className={`p-3 rounded-full ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}>
          {isPositive ? (
            <TrendingUp className="h-6 w-6" />
          ) : (
            <TrendingDown className="h-6 w-6" />
          )}
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-blue-500">
        <p className="text-blue-100 text-xs">
          {summary.transaction_count || 0} transactions tracked
        </p>
      </div>
    </Card>
  );
};

export default BalanceCard;
