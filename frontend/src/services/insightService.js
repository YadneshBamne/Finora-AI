import api from './api';

export const insightService = {
  getInsights: async (unreadOnly = false) => {
    const response = await api.get('/insights', {
      params: { unread_only: unreadOnly }
    });
    return response.data;
  },

  getInsightById: async (id) => {
    const response = await api.get(`/insights/${id}`);
    return response.data;
  },

  generateInsights: async () => {
    console.log('🤖 Calling AI agents...');
    const response = await api.post('/insights/generate-sync');
    console.log('✅ AI analysis response:', response.data);
    return response.data;
  },

  markAsRead: async (id) => {
    const response = await api.patch(`/insights/${id}/mark-read`);
    return response.data;
  },

  markAllAsRead: async () => {
    const response = await api.post('/insights/mark-all-read');
    return response.data;
  },

  deleteInsight: async (id) => {
    const response = await api.delete(`/insights/${id}`);
    return response.data;
  }
};
