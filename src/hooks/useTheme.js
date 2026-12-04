import { useState, useEffect, useCallback } from 'react';
import { APP_CONFIG, THEME_PRESETS } from '../config';

const STORAGE_KEY = 'mixin_fixin_theme_v1';
const VALID_THEMES = new Set(THEME_PRESETS.map((t) => t.id));

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_THEMES.has(saved)) return saved;
    } catch {
      // Ignore storage errors in restricted environments
    }
    return APP_CONFIG.DEFAULT_THEME;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme) => {
    if (VALID_THEMES.has(nextTheme)) {
      setThemeState(nextTheme);
    }
  }, []);

  return { theme, setTheme, presets: THEME_PRESETS };
}
