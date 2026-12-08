import { apiRequest } from './api';

export const SubscriptionService = {
  async getSubscription() {
    const res = await apiRequest('/subscription');
    return res.data;
  },

  async changePlan(plan) {
    const res = await apiRequest('/subscription/change-plan', {
      method: 'POST',
      body: JSON.stringify({ plan }),
    });
    return res.data;
  },
};
