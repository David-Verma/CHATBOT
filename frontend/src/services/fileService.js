import { API_BASE_URL, apiRequest } from './api';

export const FileService = {
  list() {
    return apiRequest('/files');
  },
  async upload(file) {
    const token = localStorage.getItem('nexa_token');
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`${API_BASE_URL}/files/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(body.error?.message || 'File upload failed.');
      error.code = body.error?.code || `HTTP_${response.status}`;
      throw error;
    }
    return body;
  },
  remove(id) {
    return apiRequest(`/files/${id}`, { method: 'DELETE' });
  },
};
