import { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";
import crypto from "crypto";

const apiKey = process.env.BYBIT_API_KEY || "";
const secretKey = process.env.BYBIT_SECRET_KEY || "";

console.log("Bybit API Key:", process.env.BYBIT_API_KEY, apiKey);
console.log("Bybit Secret Key:", process.env.BYBIT_SECRET_KEY, secretKey);

/**
 * Generates a signature using HMAC-SHA256 encryption for authentication.
 * @param timestamp - The timestamp for the request.
 * @param method - The HTTP method (e.g., GET, POST).
 * @param requestPath - The API endpoint path.
 * @param body - The request body (if any).
 * @returns The generated signature.
 */
const createSignature = (
  timestamp: string,
  method: string,
  requestPath: string,
  body: string
) => {
  try {
    const message = timestamp + method + requestPath + body;
    return crypto
      .createHmac("sha256", secretKey)
      .update(message)
      .digest("base64");
  } catch (error) {
    console.error("Error creating signature:", error);
  }
};

/**
 * Constructs the headers required for an API request.
 * @param method - The HTTP method (e.g., GET, POST).
 * @param requestPath - The API endpoint path.
 * @param body - The request body (if any).
 * @returns The constructed headers.
 */
const getHeaders = (method: string, requestPath: string, body: string = "") => {
  try {
    const timestamp = new Date().toISOString();
    const signature = createSignature(timestamp, method, requestPath, body);

    return {
      "X-BAPI-API-KEY": apiKey,
      "X-BAPI-SIGN": signature,
      "X-BAPI-TIMESTAMP": timestamp,
      "Content-Type": "application/json",
    };
  } catch (error) {
    console.error("Error getting headers:", error);
  }
};

type CandleData = [
  string, //0 timestamp -> Opening time of the candlestick, Unix timestamp format in milliseconds, e.g. 1597026383085
  string, //1 open -> Opening price
  string, //2 high -> Highest price
  string, //3 low -> Lowest price
  string, //4 close -> Closing price
  string, //5 volume -> Trading volume, with a unit of base currency
  string, //6 volCcy -> Trading volume, with a unit of quote currency
  string, //7 volCcyQuote-> Trading volume, the value is the quantity in quote currency
  string //8 confirm -> The state of candlesticks. 0: K line is uncompleted 1: K line is completed
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cache: { [key: string]: any } = {};
const CACHE_DURATION = 60 * 1000; // Cache duration in milliseconds (e.g., 1 minute is 60 * 1000)

//get candlesticks data from bybit
/**
 * Fetches candlestick data from the Bybit API for a given instrument ID and interval.
 *
 * @param {Object} params - The parameters for fetching candlestick data.
 * @param {string} params.instId - The instrument ID for which to fetch candlestick data.
 * @param {number | string} params.interval - The interval for the candlestick data (e.g., 1, 3, 5, etc.).
 * @param {number} [params.daysAgo=30] - The number of days ago from which to start fetching data (default is 30 days).
 * @returns {Promise<Array<{time: number, open: number, high: number, low: number, close: number}> | null>}
 *          A promise that resolves to an array of candlestick data objects or null if an error occurs.
 *
 * @example
 * const candlesticks = await getCandlesticksBybit({ instId: 'BTCUSD', interval: 1, daysAgo: 7 });
 * console.log(candlesticks);
 *
 * @throws Will log an error message to the console if the API request fails.
 */
const getCandlesticksBybit = async ({
  instId,
  interval = 1,
  daysAgo = 30,
}: {
  instId: string;
  interval: number | string;
  daysAgo?: number;
}): Promise<
  | Array<{
      time: number;
      open: number;
      high: number;
      low: number;
      close: number;
    }>
  | null
  | undefined
> => {
  try {
    const currentDate = new Date();
    const startTime = new Date(
      currentDate.getTime() - daysAgo * 24 * 60 * 60 * 1000
    ).getTime();
    const endTime = currentDate.getTime();

    const requestPath = `/v5/market/kline?category=inverse&symbol=${instId}&interval=${interval}&start=${startTime}&end=${endTime}`;

    const headers = getHeaders("GET", requestPath);

    const response = await axios.get("https://api.bybit.com" + requestPath, {
      headers,
    });
    const data = response.data;

    if (data.retCode === 0 && data.retMsg === "OK") {
      return data.result.list.map((candle: CandleData) => ({
        startTime: candle[0],
        openPrice: candle[1],
        highPrice: candle[2],
        lowPrice: candle[3],
        closePrice: candle[4],
      }));
    }
  } catch (error) {
    console.error("Error fetching candlestick data:", error);
    return null;
  }
};

/**
 *
 *@usage
 *GET /api/candlesticks?instId=BTCUSD&interval=1&daysAgo=7
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { instId, interval, daysAgo } = req.query;

    if (!instId) {
      res.status(400).json({
        error: "Missing required query parameters: instId and interval",
      });
      return;
    }

    const cacheKey = `${instId}-${interval}-${daysAgo}`;
    const cachedData = cache[cacheKey];

    if (cachedData && cachedData.timestamp > Date.now() - CACHE_DURATION) {
      res.status(200).json(cachedData.data);
      return;
    }

    const candlesticks = await getCandlesticksBybit({
      instId: instId as string,
      interval: interval as string,
      daysAgo: daysAgo ? parseInt(daysAgo as string) : undefined,
    });

    if (candlesticks) {
      cache[cacheKey] = {
        timestamp: Date.now(),
        data: candlesticks,
      };
      res.status(200).json(candlesticks);
    } else {
      res.status(500).json({ error: "Failed to fetch candlestick data" });
    }
  } catch (error) {
    console.error("Error fetching candlestick data:", error);
    res.status(500).json({ error: "Internal server error", details: error });
  }
}
