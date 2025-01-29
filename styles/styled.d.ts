// styles/styled.d.ts
import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    mode: string;
    colors: {
      background: string;
      foreground: string;
      text: string;
      primary: string;
      secondary: string;
      fadedBackground: string;
      secondaryBackground: string;
      modalBackground: string;
    };
    typography: {
      fontFamily: string;
    };
    chart: {
      // Candlestick chart colors OHLC
      upColor: string; // Color of the candle when the close is higher than the open
      downColor: string; // Color of the candle when the close is lower than the open
      wickUpColor: string; // Color of the wick when the close is higher than the open
      wickDownColor: string; // Color of the wick when the close is lower than the open

      background: string;
      gridLinesColor: string; // Vertical grid lines and horizontal grid lines color

      // Target price label colors
      takeProfitColor: string;
      stopLossColor: string;
    };
  }
}
