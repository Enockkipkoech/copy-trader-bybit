// components/ThemeProvider/index.tsx
import React, { createContext, useContext, useCallback, JSX } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "../../styles/theme";
import GlobalStyle from "../../styles/GlobalStyle";

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

/**
 * ThemeProvider component that provides theme context to its children.
 *
 * @param {Object} props - The component props.
 * @param {React.ReactNode} props.children - The child components to be wrapped by the ThemeProvider.
 *
 * @returns {JSX.Element | null} The ThemeProvider component with theme context or null if the theme is not loaded.
 *
 * @example
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 */
const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element | null => {
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [isThemeLoaded, setIsThemeLoaded] = React.useState(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      // const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      // setIsDarkMode(mediaQuery.matches);

      // const handler = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
      // mediaQuery.addEventListener("change", handler);
      setIsThemeLoaded(true);
      // return () => mediaQuery.removeEventListener("change", handler);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  if (!isThemeLoaded) {
    return null; // return null when theme not loaded
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <StyledThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
        <GlobalStyle />
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
