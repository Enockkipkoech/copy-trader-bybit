export type positionSide = "long" | "short";

export interface ICandlestickData {
  startTime: string; // Timestamp as a string (or number if needed)
  openPrice: string; // Open price as a string
  highPrice: string; // High price as a string
  lowPrice: string; // Low price as a string
  closePrice: string; // Close price as a string
  symbol: string; // Symbol as a string
  __typename: string; // Type name as a string
}
