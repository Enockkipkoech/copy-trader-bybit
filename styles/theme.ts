// styles/theme.ts
import { DefaultTheme } from 'styled-components';

export const lightTheme: DefaultTheme = {
  colors: {
    background: '#ffffff',
    foreground: '#171717',
    primary: '#007FFF',
    secondary: '#171717',
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
  },
};

export const darkTheme: DefaultTheme = {
  colors: {
    background: '#121212',
    foreground: '#ffffff',
    primary: '#007FFF',
    secondary: '#ffffff',
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
  },
};