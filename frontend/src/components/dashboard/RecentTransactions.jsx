import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import { formatCurrency, formatDateShort, getCategoryColor } from '../../utils/formatters';

const RecentTransactions = ({ transactions }) => {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
        <Link to="/transactions" className="text-primary-600 text-sm font-medium hover:underline">
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {transactions?.slice(0, 5).map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${getCategoryColor(transaction.category)} bg-opacity-10 rounded-full flex items-center justify-center`}>
                <span className="text-lg">{transaction.category === 'income' ? '💰' : '💳'}</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">{transaction.merchant}</p>
                <p className="text-sm text-gray-500">{formatDateShort(transaction.date)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-semibold ${transaction.amount < 0 ? 'text-green-600' : 'text-gray-900'}`}>
                {transaction.amount < 0 ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
              </span>
              {transaction.amount < 0 ? (
                <ArrowDownRight className="h-4 w-4 text-green-600" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-gray-600" />
              )}
            </div>
          </div>
        ))}

        {(!transactions || transactions.length === 0) && (
          <div className="text-center py-8 text-gray-500">
            No transactions yet
          </div>
        )}
      </div>
    </Card>
  );
};

export default RecentTransactions;
