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
    background: ' #1B262C',
    foreground: '#ffffff',
    primary: ' #1B262C',
    secondary: '#ffffff',
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
  },
};