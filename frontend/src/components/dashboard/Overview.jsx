import React from 'react';
import Card from '../common/Card';
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const Overview = ({ summary }) => {
  const stats = [
    {
      label: 'Total Spent',
      value: formatCurrency(summary?.total_spent || 0),
      icon: ShoppingBag,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      label: 'Total Income',
      value: formatCurrency(summary?.total_income || 0),
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Transactions',
      value: summary?.transaction_count || 0,
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Net Balance',
      value: formatCurrency(summary?.net || 0),
      icon: summary?.net >= 0 ? TrendingUp : TrendingDown,
      color: summary?.net >= 0 ? 'text-emerald-600' : 'text-red-600',
      bgColor: summary?.net >= 0 ? 'bg-emerald-100' : 'bg-red-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
            </div>
            <div className={`${stat.bgColor} p-3 rounded-lg`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default Overview;
