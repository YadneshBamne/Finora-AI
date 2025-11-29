import { create } from 'zustand';

const useStore = create((set) => ({
  // User
  user: null,
  setUser: (user) => set({ user }),
  
  // Insights
  insights: [],
  setInsights: (insights) => set({ insights }),
  
  // Transactions
  transactions: [],
  setTransactions: (transactions) => set({ transactions }),
  
  // Accounts
  connectedAccounts: [],
  setConnectedAccounts: (accounts) => set({ connectedAccounts: accounts }),
  
  // Loading states
  loading: false,
  setLoading: (loading) => set({ loading }),
}));

export default useStore;
