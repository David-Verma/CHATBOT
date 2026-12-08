import { API_BASE_URL, apiRequest } from './api';

export const StorageService = {
  async getSummary() {
    return apiRequest('/storage');
  },

  async upload(file) {
    const token = localStorage.getItem('nexa_token');
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/storage/upload`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });

    const body = await response.json();
    if (!response.ok) {
      const err = new Error(body.error?.message || 'Failed to upload storage file.');
      err.code = body.error?.code || `HTTP_${response.status}`;
      throw err;
    }

    return body;
  },

  async delete(id) {
    return apiRequest(`/storage/${id}`, {
      method: 'DELETE',
    });
  },

  getDownloadUrl(id) {
    return `${API_BASE_URL}/storage/${id}/download`;
  },
};
