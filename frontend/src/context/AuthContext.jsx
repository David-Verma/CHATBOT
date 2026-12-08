import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // check stored session on mount

  // ── On mount: restore session from localStorage ──
  useEffect(() => {
    async function restoreSession() {
      const token = localStorage.getItem('nexa_token');
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await AuthService.getMe();
        if (res.success && res.data?.user) {
          setUser(res.data.user);
          setIsAuthenticated(true);
        } else {
          // Token invalid — clear it
          AuthService.logout();
        }
      } catch (e) {
        // Server unreachable — keep using cached user if present
        const cached = localStorage.getItem('nexa_user');
        if (cached) {
          try {
            setUser(JSON.parse(cached));
            setIsAuthenticated(true);
          } catch { /* ignore */ }
        } else {
          AuthService.logout();
        }
      } finally {
        setIsLoading(false);
      }
    }

    restoreSession();
  }, []);

  // ── Persist user to localStorage whenever it changes ──
  useEffect(() => {
    if (user) {
      localStorage.setItem('nexa_user', JSON.stringify(user));
      document.documentElement.dataset.theme = user.themePreference || 'dark';
    } else {
      localStorage.removeItem('nexa_user');
      document.documentElement.dataset.theme = 'dark';
    }
  }, [user]);

  const login = async (email, password) => {
    const data = await AuthService.login(email, password);
    if (data?.user) {
      setUser(data.user);
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, error: 'Login failed.' };
  };

  const register = async ({ name, email, phone, password }) => {
    const data = await AuthService.register({ name, email, phone, password });
    // Registration now returns requiresVerification: true (OTP flow)
    return data;
  };

  const verifyOTP = async (email, otp) => {
    const data = await AuthService.verifyOTP(email, otp);
    if (data?.user && data?.token) {
      setUser(data.user);
      setIsAuthenticated(true);
    }
    return data;
  };

  const resendOTP = async (email) => {
    return AuthService.resendOTP(email);
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (updates) => {
    const data = await AuthService.updatePreferences(updates);
    if (data?.user) setUser(data.user);
    return data;
  };

  const completeOnboarding = async (preferences) => {
    const data = await AuthService.updatePreferences({
      ...preferences,
      onboardingCompleted: true,
    });
    if (data?.user) setUser(data.user);
    return data;
  };

  const refreshUser = async () => {
    try {
      const res = await AuthService.getMe();
      if (res.success && res.data?.user) {
        setUser(res.data.user);
        return res.data.user;
      }
    } catch (e) {
      console.error('Failed to refresh user session:', e);
    }
    return null;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        isLoading,
        login,
        register,
        verifyOTP,
        resendOTP,
        logout,
        updateProfile,
        updateUser: (updated) => setUser((prev) => (prev ? { ...prev, ...updated } : updated)),
        completeOnboarding,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
