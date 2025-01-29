// styles/theme.ts
import { DefaultTheme } from "styled-components";

export const lightTheme: DefaultTheme = {
  mode: "light",
  colors: {
    background: "#ffffff",
    foreground: "#171717",
    text: "#171717",
    primary: "#D6FC3E", //mostly on buttons
    secondary: "#171717",
    secondaryBackground: "#1F2C33",
    fadedBackground: "rgba(255, 255, 255, 0.08)",
    modalBackground: "#222E34",
  },
  typography: {
    fontFamily: "Lexend, sans-serif",
  },
  chart: {
    background: "#29363D",
    upColor: "#00C383",
    downColor: "#F22D50",
    wickUpColor: "#00C383",
    wickDownColor: "#F22D50",
    gridLinesColor: "#323E45",
    takeProfitColor: "#00C383",
    stopLossColor: "#F22D50",
  },
};

export const darkTheme: DefaultTheme = {
  mode: "dark",
  colors: {
    background: " #1B262C",
    foreground: "#ffffff",
    text: "#ffffff",
    primary: " #D6FC3E", //mostly on buttons
    secondary: "#ffffff",
    secondaryBackground: "#1F2C33",
    fadedBackground: "rgba(255, 255, 255, 0.08)",
    modalBackground: "#222E34",
  },
  typography: {
    fontFamily: "Lexend, sans-serif",
  },
  chart: {
    background: "#29363D",
    upColor: "#00C383",
    downColor: "#F22D50",
    wickUpColor: "#00C383",
    wickDownColor: "#F22D50",
    gridLinesColor: "#323E45",
    takeProfitColor: "#00C383",
    stopLossColor: "#F22D50",
  },
};
