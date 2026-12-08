import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [themePreference, setThemePreference] = useState(() => {
    const saved = localStorage.getItem('nexa_theme');
    if (saved === 'dark' || saved === 'light' || saved === 'system') return saved;
    return document.documentElement.dataset.theme || 'dark';
  });

  const [systemIsDark, setSystemIsDark] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  // Watch for system color scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setSystemIsDark(e.matches);

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Compute effective theme ('dark' or 'light')
  const effectiveTheme = useMemo(() => {
    if (themePreference === 'system') {
      return systemIsDark ? 'dark' : 'light';
    }
    return themePreference === 'light' ? 'light' : 'dark';
  }, [themePreference, systemIsDark]);

  useEffect(() => {
    // Synchronize HTML & Body element attributes & class
    const root = document.documentElement;
    root.dataset.theme = effectiveTheme;
    root.style.colorScheme = effectiveTheme;

    if (effectiveTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      document.body?.classList.add('dark');
      document.body?.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      document.body?.classList.add('light');
      document.body?.classList.remove('dark');
    }

    localStorage.setItem('nexa_theme', themePreference);
  }, [effectiveTheme, themePreference]);

  const toggleTheme = () => {
    setThemePreference((prev) => (effectiveTheme === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme) => {
    if (newTheme === 'dark' || newTheme === 'light' || newTheme === 'system') {
      setThemePreference(newTheme);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: effectiveTheme,
        themePreference,
        effectiveTheme,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
