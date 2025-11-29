import api from './api';

export const goalService = {
  getGoals: async (activeOnly = false) => {
    const response = await api.get('/goals', {
      params: { active_only: activeOnly }
    });
    return response.data;
  },

  getGoalById: async (id) => {
    const response = await api.get(`/goals/${id}`);
    return response.data;
  },

  createGoal: async (data) => {
    const response = await api.post('/goals', data);
    return response.data;
  },

  updateGoal: async (id, data) => {
    const response = await api.patch(`/goals/${id}`, data);
    return response.data;
  },

  addToGoal: async (id, amount) => {
    const response = await api.post(`/goals/${id}/add-amount`, null, {
      params: { amount }
    });
    return response.data;
  },

  deleteGoal: async (id) => {
    const response = await api.delete(`/goals/${id}`);
    return response.data;
  }
};
