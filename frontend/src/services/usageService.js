import { apiRequest } from './api';

export const UsageService = {
  summary() {
    return apiRequest('/usage/summary');
  },
};
