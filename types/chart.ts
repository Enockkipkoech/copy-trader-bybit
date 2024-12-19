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
