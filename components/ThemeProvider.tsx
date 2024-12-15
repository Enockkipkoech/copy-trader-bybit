// components/ThemeProvider.tsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { lightTheme, darkTheme, Theme } from '../styles/theme';
import { createGlobalStyle } from 'styled-components';

// Global Styles
const GlobalStyle = createGlobalStyle<{ theme: Theme }>`
  body {
    background-color: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    font-family: ${props => props.theme.typography.fontFamily};
    margin: 0;
    padding: 0;
    transition: all 0.3s ease;
  }
`;

// Theme Context
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  toggleTheme: () => {},
  isDarkMode: false
});

// Theme Provider Props
interface ThemeProviderProps {
  children: React.ReactNode;
}

// Main Theme Provider Component
const CustomThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const newThemeMode = !isDarkMode;
    setIsDarkMode(newThemeMode);
    localStorage.setItem('theme', newThemeMode ? 'dark' : 'light');
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDarkMode }}>
      <StyledThemeProvider theme={theme}>
        <>
          <GlobalStyle theme={theme} />
          {children}
        </>
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

// Hooks
const useTheme = () => useContext(ThemeContext);

// Exports
export { 
  CustomThemeProvider as ThemeProvider, 
  useTheme 
};