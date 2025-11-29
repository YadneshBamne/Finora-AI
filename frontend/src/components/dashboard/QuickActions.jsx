import React from 'react';
import { Plus, RefreshCw, Sparkles, Link as LinkIcon } from 'lucide-react';
import Card from '../common/Card';

const QuickActions = ({ 
  onAddTransaction, 
  onSync, 
  onGenerateInsights, 
  onConnectBank, 
  hasAccounts 
}) => {
  const actions = [
    { 
      icon: Plus, 
      label: 'Add Transaction', 
      onClick: onAddTransaction,
      color: 'bg-blue-500',
      description: 'Manual entry'
    },
    { 
      icon: hasAccounts ? RefreshCw : LinkIcon, 
      label: hasAccounts ? 'Sync Data' : 'Connect Bank', 
      onClick: hasAccounts ? onSync : onConnectBank,
      color: hasAccounts ? 'bg-purple-500' : 'bg-green-500',
      description: hasAccounts ? 'Update transactions' : 'Link account'
    },
    { 
      icon: Sparkles, 
      label: 'AI Analysis', 
      onClick: onGenerateInsights,
      color: 'bg-orange-500',
      description: 'Run Gemini AI'
    },
  ];

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.onClick}
              className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className={`${action.color} text-white p-2 rounded-lg group-hover:scale-110 transition-transform`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-left flex-1">
                <p className="font-medium text-gray-900 group-hover:text-blue-700">
                  {action.label}
                </p>
                <p className="text-xs text-gray-500">{action.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export default QuickActions;
