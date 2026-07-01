import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Mode = 'dark' | 'light';
export type AccentTheme = 'blue' | 'purple' | 'emerald';

interface ThemeState {
  mode: Mode;
  accent: AccentTheme;
  toggleMode: () => void;
  setMode: (m: Mode) => void;
  setAccent: (a: AccentTheme) => void;
}

const ACCENTS: Record<AccentTheme, string> = {
  blue: '51 102 255',
  purple: '139 92 246',
  emerald: '16 185 129',
};

const ThemeContext = createContext<ThemeState | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('dark');
  const [accent, setAccent] = useState<AccentTheme>('blue');

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    root.style.setProperty('--accent', ACCENTS[accent]);
  }, [mode, accent]);

  const value = useMemo<ThemeState>(
    () => ({
      mode,
      accent,
      toggleMode: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
      setMode,
      setAccent,
    }),
    [mode, accent],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeState {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
