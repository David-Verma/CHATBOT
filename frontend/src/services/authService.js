import { apiRequest } from './api';

export const AuthService = {
  async register(data) {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    // Registration returns { requiresVerification: true } — no token yet
    return res.data;
  },

  async verifyOTP(email, otp) {
    const res = await apiRequest('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
    // Verification returns { user, token }
    if (res.data?.token) {
      localStorage.setItem('nexa_token', res.data.token);
    }
    return res.data;
  },

  async resendOTP(email) {
    const res = await apiRequest('/auth/resend-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    return res.data;
  },

  async login(email, password) {
    const res = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (res.data?.token) {
      localStorage.setItem('nexa_token', res.data.token);
    }
    return res.data;
  },

  async getMe() {
    return apiRequest('/auth/me');
  },

  async updatePreferences(updates) {
    const res = await apiRequest('/auth/me/preferences', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
    return res.data;
  },

  async forgotPassword(email) {
    const res = await apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    return res.data;
  },

  async resetPassword(email, otp, newPassword) {
    const res = await apiRequest('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email, otp, newPassword }),
    });
    return res.data;
  },

  logout() {
    localStorage.removeItem('nexa_token');
    localStorage.removeItem('nexa_user');
  },
};
