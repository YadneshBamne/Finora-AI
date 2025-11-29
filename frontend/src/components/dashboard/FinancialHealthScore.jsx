import React from 'react';
import Card from '../common/Card';
import { TrendingUp, Shield, Target, Zap } from 'lucide-react';

const FinancialHealthScore = ({ summary, accounts, hasInsights }) => {
  // Calculate health score (0-100)
  let score = 0;
  let factors = [];

  // Factor 1: Has connected accounts (20 points)
  if (accounts && accounts.length > 0) {
    score += 20;
    factors.push({ label: 'Connected Accounts', value: 20, icon: Shield });
  }

  // Factor 2: Has transaction data (20 points)
  if (summary && summary.transaction_count > 0) {
    score += 20;
    factors.push({ label: 'Transaction Tracking', value: 20, icon: TrendingUp });
  }

  // Factor 3: Positive net balance (30 points)
  if (summary && summary.net > 0) {
    const netScore = Math.min(30, (summary.net / 1000) * 10);
    score += netScore;
    factors.push({ label: 'Positive Cash Flow', value: Math.round(netScore), icon: Zap });
  }

  // Factor 4: Has AI insights (30 points)
  if (hasInsights) {
    score += 30;
    factors.push({ label: 'AI Insights Active', value: 30, icon: Target });
  }

  const getScoreColor = () => {
    if (score >= 80) return 'text-green-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreLabel = () => {
    if (score >= 80) return 'Excellent';
    if (score >= 50) return 'Good';
    return 'Needs Attention';
  };

  const getProgressColor = () => {
    if (score >= 80) return 'from-green-500 to-green-600';
    if (score >= 50) return 'from-orange-500 to-orange-600';
    return 'from-red-500 to-red-600';
  };

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Financial Health Score
          </h3>
          <p className="text-sm text-gray-600">
            Based on your account connections and activity
          </p>
        </div>
        <div className="text-center">
          <div className={`text-4xl font-bold ${getScoreColor()}`}>
            {Math.round(score)}
          </div>
          <div className="text-sm text-gray-600 font-medium">{getScoreLabel()}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
        <div
          className={`bg-gradient-to-r ${getProgressColor()} h-3 rounded-full transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Factors */}
      {factors.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {factors.map((factor, idx) => {
            const Icon = factor.icon;
            return (
              <div key={idx} className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200">
                <Icon className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-600 truncate">{factor.label}</p>
                  <p className="text-sm font-semibold text-gray-900">
                    +{factor.value} pts
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-4 text-sm text-gray-500">
          Connect accounts and add transactions to improve your score
        </div>
      )}
    </Card>
  );
};

export default FinancialHealthScore;
