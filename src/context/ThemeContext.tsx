import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useMemo,
} from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material';
import { createDynamicTheme } from '../theme/AppTheme';

export type ThemeMode = 'light' | 'dark' | 'system';
export type FontSize = 'small' | 'medium' | 'large';
export type FontFamily = 'Arial' | 'Times New Roman' | 'Courier New';
export type CodeTheme =
  | 'monokai'
  | 'dracula'
  | 'github_dark'
  | 'twilight'
  | 'tomorrow_night'
  | 'github'
  | 'chrome'
  | 'xcode';

interface ThemeContextType {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  effectiveMode: 'light' | 'dark';
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  fontFamily: FontFamily;
  setFontFamily: (family: FontFamily) => void;
  codeTheme: CodeTheme;
  setCodeTheme: (codeTheme: CodeTheme) => void;
}

// Create the empty Context (like an empty building or phone line with no one answering)
// ThemeProvider will later fill this context with actual data (mode, setMode, fontSize, etc.)
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'app-theme-mode';
const FONT_SIZE_STORAGE_KEY = 'app-font-size';
const FONT_FAMILY_STORAGE_KEY = 'app-font-family';
const CODE_THEME_STORAGE_KEY = 'app-code-theme';

const getSystemTheme = (): 'light' | 'dark' => {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

const getStoredTheme = (): ThemeMode => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored;
    }
  } catch (error) {
    console.error('Error reading theme from localStorage:', error);
  }
  return 'system';
};

const storeTheme = (mode: ThemeMode): void => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch (error) {
    console.error('Error storing theme to localStorage:', error);
  }
};

const getStoredFontSize = (): FontSize => {
  try {
    const stored = localStorage.getItem(FONT_SIZE_STORAGE_KEY);
    if (stored === 'small' || stored === 'medium' || stored === 'large') {
      return stored;
    }
  } catch (error) {
    console.error('Error reading font size from localStorage:', error);
  }
  return 'medium';
};

const storeFontSize = (size: FontSize): void => {
  try {
    localStorage.setItem(FONT_SIZE_STORAGE_KEY, size);
  } catch (error) {
    console.error('Error storing font size to localStorage:', error);
  }
};

const getStoredFontFamily = (): FontFamily => {
  try {
    const stored = localStorage.getItem(FONT_FAMILY_STORAGE_KEY);
    if (
      stored === 'Arial' ||
      stored === 'Times New Roman' ||
      stored === 'Courier New'
    ) {
      return stored as FontFamily;
    }
  } catch (error) {
    console.error('Error reading font family from localStorage:', error);
  }
  return 'Arial';
};

const storeFontFamily = (family: FontFamily): void => {
  try {
    localStorage.setItem(FONT_FAMILY_STORAGE_KEY, family);
  } catch (error) {
    console.error('Error storing font family to localStorage:', error);
  }
};

const getDefaultCodeTheme = (effectiveMode: 'light' | 'dark'): CodeTheme => {
  return effectiveMode === 'dark' ? 'dracula' : 'github';
};

const getStoredCodeTheme = (): CodeTheme | null => {
  try {
    const stored = localStorage.getItem(CODE_THEME_STORAGE_KEY);
    return stored as CodeTheme | null;
  } catch {
    return null;
  }
};

const storeCodeTheme = (theme: CodeTheme): void => {
  try {
    localStorage.setItem(CODE_THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error('Error storing code theme:', error);
  }
};

interface ThemeProviderProps {
  children: ReactNode;
}

// ThemeProvider is like the "central office operator" who fills the empty ThemeContext with data
// It stores all theme data (mode, fontSize, fontFamily) and PUTS IT INTO ThemeContext
// Then all child components wrapped by <ThemeProvider> can access this data via useTheme()
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>(getStoredTheme);
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(
    getSystemTheme,
  );
  const [fontSize, setFontSizeState] = useState<FontSize>(getStoredFontSize);
  const [fontFamily, setFontFamilyState] =
    useState<FontFamily>(getStoredFontFamily);
  const [codeTheme, setCodeThemeState] = useState<CodeTheme>(() => {
    return getStoredCodeTheme() ?? getDefaultCodeTheme(getSystemTheme());
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent | MediaQueryList): void => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };

    handleChange(mediaQuery);

    mediaQuery.addEventListener('change', handleChange);
    return (): void => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const effectiveMode: 'light' | 'dark' = useMemo(() => {
    return mode === 'system' ? systemTheme : mode;
  }, [mode, systemTheme]);

  // This is the setMode function where the logic of mode switching is implemented
  // It updates the state AND saves to localStorage so the choice persists
  const setMode = (newMode: ThemeMode): void => {
    setModeState(newMode);
    storeTheme(newMode);
  };

  const setFontSize = (size: FontSize): void => {
    setFontSizeState(size);
    storeFontSize(size);
  };

  const setFontFamily = (family: FontFamily): void => {
    setFontFamilyState(family);
    storeFontFamily(family);
  };

  const setCodeTheme = (theme: CodeTheme): void => {
    setCodeThemeState(theme);
    storeCodeTheme(theme);
  };

  const theme = useMemo(() => {
    return createDynamicTheme(effectiveMode, fontSize, fontFamily);
  }, [effectiveMode, fontSize, fontFamily]);

  // Package all data and functions together that we want to provide to the themeContext
  const contextValue = useMemo(
    () => ({
      mode,
      setMode,
      effectiveMode,
      fontSize,
      setFontSize,
      fontFamily,
      setFontFamily,
      codeTheme,
      setCodeTheme,
    }),
    [mode, effectiveMode, fontSize, fontFamily, codeTheme],
  );

  // HERE is the key moment: Fill the empty ThemeContext with data!
  // ThemeContext.Provider takes the empty context and fills it with contextValue
  // value={contextValue} means: "Put this data INTO the context"
  // Now all {children} components (= Buttons) can access mode, setMode, etc. via useTheme()
  // Components like AppearanceAccordion can now call useTheme() to get the data from ThemeContext
  // Usage example in App.tsx : <ThemeProvider><AppRouter /></ThemeProvider> Accordion is inside AppRouter (see comment App.tsx)
  return (
    <ThemeContext.Provider value={contextValue}>
      {/* MuiThemeProvider passes the theme/CSS styling to child components (Buttons, etc.). They generate HTML and CSS from it in the browser. */}
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

// useTheme is a Hook (like a phone call) to access theme data from ThemeContext
// Similar to how useTranslation() gives you t(), this gives you mode, setMode, fontSize, etc.
// Usage: const { mode, setMode } = useTheme();
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = (): ThemeContextType => {
  // useContext is like calling the central office to get the data
  // Similar to how useTranslation uses useContext(I18nextContext) to get t()
  const context = useContext(ThemeContext);

  // Error check: Did you forget to wrap your component with <ThemeProvider>?
  // If yes, throw an error to remind you
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};
