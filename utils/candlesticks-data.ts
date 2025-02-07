import { ICandlestickData } from "@/types/chart";
import { KlineIntervalV3, RestClientV5 } from "bybit-api";

// Initialize the Bybit client
const client = new RestClientV5({
  key: process.env.BYBIT_API_KEY_LT_PLAYS!,
  secret: process.env.BYBIT_API_SECRET_LT_PLAYS!,
  testnet: false,
  enable_time_sync: true,
});

type CandleData = [
  string, //0 timestamp -> Opening time of the candlestick, Unix timestamp format in milliseconds, e.g. 1597026383085
  string, //1 open -> Opening price
  string, //2 high -> Highest price
  string, //3 low -> Lowest price
  string, //4 close -> Closing price
  string, //5 volume -> Volume
  string //6 turnover -> Turnover
];
// Cache configuration
interface CacheEntry {
  timestamp: number;
  data: ICandlestickData[];
}

const cache: Record<string, CacheEntry> = {};
const CACHE_DURATION = 60 * 1000; // 1 minute cache

// Fetch available symbols from Bybit
async function fetchAvailableSymbols(): Promise<string[]> {
  const response = await client.getInstrumentsInfo({ category: "linear" });

  if (response.retCode !== 0) {
    throw new Error(`Failed to fetch instruments: ${response.retMsg}`);
  }

  return response.result.list.map(
    (instrument: { symbol: string }) => instrument.symbol
  );
}

// Validate and find the correct symbol
async function validateSymbol(symbol: string): Promise<string> {
  const availableSymbols = await fetchAvailableSymbols();
  const upperSymbol = symbol.toUpperCase();

  if (availableSymbols.includes(upperSymbol)) {
    return upperSymbol;
  }

  const matchedSymbol = availableSymbols.find((availableSymbol) =>
    availableSymbol.includes(upperSymbol)
  );

  if (matchedSymbol) {
    return matchedSymbol;
  }

  throw new Error(`Symbol ${symbol} not found on Bybit.`);
}

// Get historical kline data
export async function getHistoricalKlineData(
  symbol: string,
  interval: KlineIntervalV3,
  daysAgo: number = 30
) {
  try {
    const validSymbol = await validateSymbol(symbol);

    const endTime = Date.now();
    const startTime = endTime - daysAgo * 24 * 60 * 60 * 1000;

    const response = await client.getKline({
      category: "linear",
      symbol: validSymbol,
      interval: interval,
      start: startTime,
      end: endTime,
      limit: 1000,
    });

    if (response.retCode !== 0) {
      throw new Error(`Failed to fetch data: ${response.retMsg}`);
    }

    if (response.retCode === 0 && response.retMsg === "OK") {
      return response.result.list.map((candle: CandleData) => ({
        startTime: candle[0],
        openPrice: candle[1],
        highPrice: candle[2],
        lowPrice: candle[3],
        closePrice: candle[4],
        symbol: validSymbol,
        createdAt: new Date(parseInt(candle[0])).toISOString(),
        __typename: "CandlestickData",
      }));
    }
  } catch (error) {
    console.error("Error fetching historical kline data:", error);
    throw error;
  }
}

// symbol: 'BTCUSD', interval: 1, daysAgo: 7

export const getKlineData = async (
  symbol: string,
  interval: KlineIntervalV3,
  daysAgo?: number
) => {
  try {
    if (!symbol || !interval) {
      return [];
    }

    const cacheKey = `${symbol}-${interval}-${daysAgo}`;
    const cachedData = cache[cacheKey];

    if (cachedData && cachedData.timestamp > Date.now() - CACHE_DURATION) {
      return cachedData.data;
    }

    const candlesticks = await getHistoricalKlineData(
      symbol,
      interval,
      daysAgo ?? 30
    );

    if (candlesticks) {
      cache[cacheKey] = {
        timestamp: Date.now(),
        data: candlesticks,
      };
      return candlesticks;
    }
  } catch (error) {
    console.error("Error fetching kline data:", error);
  }
};
