import { NextApiRequest, NextApiResponse } from "next";
import { KlineIntervalV3, RestClientV5 } from "bybit-api";
import { CandlestickData, Time } from "lightweight-charts";

// Initialize the Bybit client
const client = new RestClientV5({
  key: process.env.BYBIT_API_KEY_LT_PLAYS!,
  secret: process.env.BYBIT_API_SECRET_LT_PLAYS!,
  testnet: false,
  enable_time_sync: true,
});

// Cache configuration
interface CacheEntry {
  timestamp: number;
  data: CandlestickData[];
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
async function getHistoricalKlineData(
  symbol: string,
  interval: KlineIntervalV3,
  daysAgo: number = 30
): Promise<CandlestickData[]> {
  try {
    const validSymbol = await validateSymbol(symbol);

    const endTime = Date.now();
    const startTime = endTime - daysAgo * 24 * 60 * 60 * 1000;

    const response = await client.getKline({
      category: "linear",
      symbol: validSymbol,
      interval,
      start: startTime,
      end: endTime,
      limit: 1000,
    });

    if (response.retCode !== 0) {
      throw new Error(`Failed to fetch data: ${response.retMsg}`);
    }

    return response.result.list.map(
      (kline: [string, string, string, string, string, string, string]) => ({
        time: (parseInt(kline[0], 10) / 1000) as Time,
        open: parseFloat(kline[1]),
        high: parseFloat(kline[2]),
        low: parseFloat(kline[3]),
        close: parseFloat(kline[4]),
      })
    );
  } catch (error) {
    console.error("Error fetching historical kline data:", error);
    throw error;
  }
}

interface CandlestickRequestBody {
  symbol: string;
  interval: KlineIntervalV3;
  daysAgo?: number;
}

/**
 * API handler for candlestick data
 * @usage post /api/candlesticks-data
 * @body {
    "symbol":"BTCUSDT",
    "interval":1,
    "daysAgo":7
    }
 */

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed" });
    }

    const { symbol, interval, daysAgo }: Partial<CandlestickRequestBody> =
      req.body;

    if (!symbol || !interval) {
      return res.status(400).json({
        error:
          "Missing required query parameters: symbol and interval are required",
      });
    }

    const cacheKey = `${symbol}-${interval}-${daysAgo}`;
    const cachedData = cache[cacheKey];

    if (cachedData && cachedData.timestamp > Date.now() - CACHE_DURATION) {
      return res.status(200).json(cachedData.data);
    }

    const candlesticks = await getHistoricalKlineData(
      symbol,
      interval,
      daysAgo ?? 30
    );

    cache[cacheKey] = {
      timestamp: Date.now(),
      data: candlesticks,
    };

    res.status(200).json(candlesticks);
  } catch (error) {
    console.error("Error in API handler:", error);
    res.status(500).json({
      error: "Internal server error",
      message:
        error instanceof Error ? error.message : "Unknown error occurred",
    });
  }
}
