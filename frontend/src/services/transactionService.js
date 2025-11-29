import api from './api';

export const transactionService = {
  // Get transactions
  getTransactions: async (params = {}) => {
    const response = await api.get('/transactions', { params });
    return response.data;
  },

  // Create manual transaction
  createTransaction: async (transaction) => {
    const response = await api.post('/transactions', transaction);
    return response.data;
  },

  // Get summary
  getSummary: async (days = 30) => {
    const response = await api.get('/transactions/summary', {
      params: { days }
    });
    return response.data;
  },

  // Get category breakdown
  getCategoryBreakdown: async (days = 30) => {
    const response = await api.get('/transactions/category-breakdown', {
      params: { days }
    });
    return response.data;
  },
};
