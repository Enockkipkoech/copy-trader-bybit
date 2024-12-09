import { createTheme } from "@mui/material/styles";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
    text: {
      primary: "#000000",
      secondary: "#ffffff",
    },
    background: {
      default: "#f5f5f5",
    },
    common: {
      white: "#ffffff",
      black: "#000000",
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
    text: {
      primary: "#ffffff",
      secondary: "#000000",
    },
    background: {
      default: "#000000",
    },
    common: {
      white: "#ffffff",
      black: "#000000",
    },
  },
});
