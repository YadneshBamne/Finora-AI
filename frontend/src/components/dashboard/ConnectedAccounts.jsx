import React from 'react';
import Card from '../common/Card';
import { Banknote, CreditCard, Wallet, Building2 } from 'lucide-react';

const getAccountIcon = (type) => {
  if (!type) return Wallet;
  const t = type.toLowerCase();
  if (t.includes('credit')) return CreditCard;
  if (t.includes('loan')) return Banknote;
  if (t.includes('checking')) return Wallet;
  if (t.includes('savings')) return Banknote;
  return Wallet;
};

const getAccountColor = (type) => {
  if (!type) return 'bg-gray-100 text-gray-600';
  const t = type.toLowerCase();
  if (t.includes('credit')) return 'bg-purple-100 text-purple-600';
  if (t.includes('loan')) return 'bg-red-100 text-red-600';
  if (t.includes('checking')) return 'bg-blue-100 text-blue-600';
  if (t.includes('savings')) return 'bg-green-100 text-green-600';
  if (t.includes('investment')) return 'bg-orange-100 text-orange-600';
  return 'bg-gray-100 text-gray-600';
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

const formatDate = (dateString) => {
  if (!dateString) return 'Recently';
  const date = new Date(dateString);
  return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
    -Math.round((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24)),
    'day'
  );
};

const ConnectedAccounts = ({ accounts }) => {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Building2 className="h-5 w-5 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">
          Connected Accounts
        </h3>
      </div>

      {(!accounts || accounts.length === 0) ? (
        <div className="text-center py-6">
          <p className="text-sm text-gray-500 mb-2">
            No bank accounts connected yet
          </p>
          <p className="text-xs text-gray-400">
            Use "Connect Bank" button to link your accounts
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {accounts.map((acc, idx) => {
            const Icon = getAccountIcon(acc.account_type);
            const colorClass = getAccountColor(acc.account_type);
            
            return (
              <div
                key={`${acc.id}-${idx}`}
                className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${colorClass}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {acc.account_name || 'Account'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {acc.institution_name || 'Bank'}
                      </p>
                    </div>
                  </div>
                  {acc.balance != null && (
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        {formatCurrency(acc.balance)}
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mt-2 pt-2 border-t border-gray-100">
                  <span className="capitalize">
                    {acc.account_type?.replace('_', ' ') || 'Account'}
                  </span>
                  {acc.connected_at && (
                    <span>Connected {formatDate(acc.connected_at)}</span>
                  )}
                </div>
              </div>
            );
          })}
          
          <div className="pt-2 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              {accounts.length} {accounts.length === 1 ? 'account' : 'accounts'} connected
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};

export default ConnectedAccounts;
