// styles/theme.ts
export const lightTheme = {
    colors: {
      background: '#ffffff',
      text: '#000000',
      primary: '#007bff',
      secondary: '#6c757d',
    },
    typography: {
      fontFamily: 'Arial, sans-serif',
    }
  };
  
  export const darkTheme = {
    colors: {
      background: '#121212',
      text: '#ffffff',
      primary: '#3f51b5',
      secondary: '#f50057',
    },
    typography: {
      fontFamily: 'Arial, sans-serif',
    }
  };
  
  export type Theme = typeof lightTheme;