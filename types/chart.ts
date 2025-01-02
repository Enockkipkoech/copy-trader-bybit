export type positionSide = "Buy" | "Sell";

export interface ICandlestickData {
  startTime: string; // Timestamp as a string (or number if needed)
  openPrice: string; // Open price as a string
  highPrice: string; // High price as a string
  lowPrice: string; // Low price as a string
  closePrice: string; // Close price as a string
  symbol: string; // Symbol as a string
  createdAt: string; // Timestamp as a string (or number if needed)
  __typename: string; // Type name as a string
}
