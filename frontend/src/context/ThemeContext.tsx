import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

const STORAGE_KEY = 'persona-theme';

export interface ThemeColors {
  gold: string;
  background: string;
  surface: string;
  tabBarBg: string;
  textColor: string;
}

const DEFAULT_THEME: ThemeColors = {
  gold: '#d4b483',
  background: '#0a0a0a',
  surface: '#1a1a1a',
  tabBarBg: '#0a0a0a',
  textColor: '#e5e5e5',
};

const HEX = /^#[0-9A-Fa-f]{6}$/;
function validHex(s: unknown): s is string {
  return typeof s === 'string' && HEX.test(s);
}

function loadTheme(): ThemeColors {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_THEME;
    const parsed = JSON.parse(raw) as Partial<ThemeColors>;
    return {
      gold: validHex(parsed.gold) ? parsed.gold : DEFAULT_THEME.gold,
      background: validHex(parsed.background) ? parsed.background : DEFAULT_THEME.background,
      surface: validHex(parsed.surface) ? parsed.surface : DEFAULT_THEME.surface,
      tabBarBg: validHex(parsed.tabBarBg) ? parsed.tabBarBg : DEFAULT_THEME.tabBarBg,
      textColor: validHex(parsed.textColor) ? parsed.textColor : DEFAULT_THEME.textColor,
    };
  } catch {
    return DEFAULT_THEME;
  }
}

function saveTheme(theme: ThemeColors) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
  } catch (_) {}
}

export type ThemeTemplate = keyof typeof THEME_TEMPLATES;

export const THEME_TEMPLATES: Record<string, ThemeColors> = {
  Default: {
    gold: '#d4b483',
    background: '#0a0a0a',
    surface: '#1a1a1a',
    tabBarBg: '#0a0a0a',
    textColor: '#e5e5e5',
  },
  'Rose gold': {
    gold: '#b76e79',
    background: '#0a0a0a',
    surface: '#1a1516',
    tabBarBg: '#0d0a0b',
    textColor: '#e8e0e1',
  },
  Silver: {
    gold: '#c0c0c0',
    background: '#0c0c0c',
    surface: '#1a1a1a',
    tabBarBg: '#0c0c0c',
    textColor: '#e5e5e5',
  },
  Copper: {
    gold: '#b87333',
    background: '#0d0a08',
    surface: '#1a1512',
    tabBarBg: '#0d0a08',
    textColor: '#e8e4e0',
  },
  Midnight: {
    gold: '#7eb8da',
    background: '#0a0e14',
    surface: '#141a22',
    tabBarBg: '#0a0e14',
    textColor: '#d8e4ec',
  },
  Forest: {
    gold: '#8fbc8f',
    background: '#0a0f0a',
    surface: '#141c14',
    tabBarBg: '#0a0f0a',
    textColor: '#dce8dc',
  },
  Sunset: {
    gold: '#e07c54',
    background: '#140c0a',
    surface: '#1a1210',
    tabBarBg: '#140c0a',
    textColor: '#f0e4e0',
  },
  'High contrast': {
    gold: '#ffd700',
    background: '#000000',
    surface: '#1a1a1a',
    tabBarBg: '#000000',
    textColor: '#ffffff',
  },
};

interface ThemeContextValue {
  theme: ThemeColors;
  setGold: (hex: string) => void;
  setBackground: (hex: string) => void;
  setSurface: (hex: string) => void;
  setTabBarBg: (hex: string) => void;
  setTextColor: (hex: string) => void;
  setTheme: (theme: Partial<ThemeColors>) => void;
  applyTemplate: (name: string) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function applyTheme(theme: ThemeColors) {
  const root = document.documentElement;
  const body = document.body;
  const { r: gr, g: gg, b: gb } = hexToRgb(theme.gold);
  root.style.setProperty('--color-gold', theme.gold);
  root.style.setProperty('--color-gold-rgb', `${gr}, ${gg}, ${gb}`);
  root.style.setProperty('--color-bg', theme.background);
  root.style.setProperty('--color-surface', theme.surface);
  root.style.setProperty('--color-tabbar-bg', theme.tabBarBg);
  root.style.setProperty('--color-text', theme.textColor);
  root.style.backgroundColor = theme.background;
  body.style.backgroundColor = theme.background;
  body.style.color = theme.textColor;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeColors>(loadTheme);

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  const setGold = useCallback((hex: string) => {
    if (HEX.test(hex)) setThemeState((prev) => ({ ...prev, gold: hex }));
  }, []);
  const setBackground = useCallback((hex: string) => {
    if (HEX.test(hex)) setThemeState((prev) => ({ ...prev, background: hex }));
  }, []);
  const setSurface = useCallback((hex: string) => {
    if (HEX.test(hex)) setThemeState((prev) => ({ ...prev, surface: hex }));
  }, []);
  const setTabBarBg = useCallback((hex: string) => {
    if (HEX.test(hex)) setThemeState((prev) => ({ ...prev, tabBarBg: hex }));
  }, []);
  const setTextColor = useCallback((hex: string) => {
    if (HEX.test(hex)) setThemeState((prev) => ({ ...prev, textColor: hex }));
  }, []);

  const setTheme = useCallback((partial: Partial<ThemeColors>) => {
    setThemeState((prev) => {
      const next = { ...prev };
      if (validHex(partial.gold)) next.gold = partial.gold;
      if (validHex(partial.background)) next.background = partial.background;
      if (validHex(partial.surface)) next.surface = partial.surface;
      if (validHex(partial.tabBarBg)) next.tabBarBg = partial.tabBarBg;
      if (validHex(partial.textColor)) next.textColor = partial.textColor;
      return next;
    });
  }, []);

  const applyTemplate = useCallback((name: string) => {
    const t = THEME_TEMPLATES[name];
    if (t) setThemeState({ ...t });
  }, []);

  const resetTheme = useCallback(() => setThemeState(DEFAULT_THEME), []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setGold,
        setBackground,
        setSurface,
        setTabBarBg,
        setTextColor,
        setTheme,
        applyTemplate,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
