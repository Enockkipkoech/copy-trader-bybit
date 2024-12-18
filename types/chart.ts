export type positionSide = "long" | "short";

export interface ICandlestickData {
  timestamp: string; // Timestamp as a string (or number if needed)
  open: string; // Open price as a string
  high: string; // High price as a string
  low: string; // Low price as a string
  close: string; // Close price as a string
  volume?: string; // Trading volume as a string
  quoteVolume?: string; // Quote volume as a string
  closeTime?: string; // Close time as a string
  numberOfTrades?: string; // Number of trades as a string
}

/**
 * target zone highlight on an active trade
 * both for @param topLine and @param bottomLine colors
 */
export interface ChartTargetZonesColors {
  LineColor: "rgba(38, 166, 154, 1)" | "rgba(239, 83, 80, 1)";
  FillColor1: "rgba(38, 166, 154, 0.28)" | "rgba(239, 83, 80, 0.28)";
  FillColor2: "rgba(38, 166, 154, 0.05)" | "rgba(239, 83, 80, 0.05)";
}
