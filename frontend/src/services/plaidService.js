import api from './api';

export const plaidService = {
  // Create Plaid Link token
  createLinkToken: async () => {
    const response = await api.post('/plaid/create-link-token');
    return response.data;
  },

  // Exchange public token
  exchangePublicToken: async (publicToken) => {
    const response = await api.post('/plaid/exchange-token', {
      public_token: publicToken,
    });
    return response.data;
  },

  // Sync transactions
  syncTransactions: async () => {
    const response = await api.post('/plaid/sync-transactions');
    return response.data;
  },

  // Get connected accounts
  getConnectedAccounts: async () => {
    const response = await api.get('/plaid/connected-accounts');
    return response.data;
  },
};
