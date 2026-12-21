import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const storageKey = 'nice_gadgets_theme';
const themeColors: Record<Theme, string> = {
  light: '#ffffff',
  dark: '#000000',
};

function readTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(storageKey);

    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // storage may be unavailable; fall back to the system preference
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  root.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', themeColors[theme]);
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;

    // Smoothly cross-fade colours for one beat, then drop the helper class.
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 400);

    setTheme(current => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';

      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // ignore unavailable storage
      }

      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
