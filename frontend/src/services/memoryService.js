import { apiRequest } from './api';

export const MemoryService = {
  list() {
    return apiRequest('/memories');
  },
  create(fact, category) {
    return apiRequest('/memories', {
      method: 'POST',
      body: JSON.stringify({ fact, category }),
    });
  },
  update(id, fact, category) {
    return apiRequest(`/memories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ fact, category }),
    });
  },
  remove(id) {
    return apiRequest(`/memories/${id}`, { method: 'DELETE' });
  },
  clear() {
    return apiRequest('/memories/clear-all', { method: 'DELETE' });
  },
};
