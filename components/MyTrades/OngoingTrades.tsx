/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import { ChartContainer, ChartHeader, OngoingTradesContainer } from "./styles";
import {
  createChart,
  IChartApi,
  ISeriesApi,
  Time,
  UTCTimestamp,
} from "lightweight-charts";
import { ICandlestickData, positionSide } from "@/types/chart";
import { useTheme } from "styled-components";

const OngoingTrades = () => {
  const theme = useTheme();

  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const priceLineRef = useRef<any | null>(null);
  const stopLossLineRef = useRef<any | null>(null);
  const takeProfitLineRef = useRef<any | null>(null);
  const baselineSeriesRef = useRef<ISeriesApi<"Baseline"> | null>(null);

  const [positionSide, setPositionSide] = useState<positionSide>("long"); // Position side can be either "long" or "short"
  const [entryPrice, setEntryPrice] = useState(217.5);
  const [takeProfitPrice, setTakeProfitPrice] = useState(218.2);
  const [stopLossPrice, setStopLossPrice] = useState(216.3);

  //TODO: Fetch data from the server
  /**
   * @param instId eg. "BTC-USD"
   * @returns data for the candlestick chart with the given instrument id in ascending order
   */
  const fetchCandlestickData = async (instId: string) => {
    try {
      //Logic to fetch data from the server

      const transformedData = data.map((item) => ({
        time: Math.floor(Number(item.timestamp) / 1000) as Time, // Convert timestamp to milliseconds
        open: parseFloat(item.open),
        high: parseFloat(item.high),
        low: parseFloat(item.low),
        close: parseFloat(item.close),
      }));

      //Sort data by time in ascending order
      transformedData.sort((a: any, b: any) => a.time - b.time);
      return transformedData;
    } catch (error: any) {
      console.error("Failed to fetch data", error);
      return [];
    }
  };

  //update Candlestick data
  const updateCandlestickData = async () => {
    const candlestickData = await fetchCandlestickData("BTC-USD");

    candlestickSeriesRef.current?.setData(candlestickData);

    if (candlestickSeriesRef.current) {
      candlestickSeriesRef.current.setData(candlestickData);

      // Update price line to the latest closing price
      if (candlestickData.length > 0) {
        if (priceLineRef.current) {
          candlestickSeriesRef.current.removePriceLine(priceLineRef.current);
        }
        priceLineRef.current = candlestickSeriesRef.current.createPriceLine({
          price: entryPrice,
          color: "green",
          lineWidth: 1,
          lineStyle: 0,
          axisLabelVisible: true,
          title: `Entry`,
        });
      }

      // Update the take profit line if set
      if (takeProfitPrice !== null && takeProfitLineRef.current) {
        candlestickSeriesRef.current.removePriceLine(takeProfitLineRef.current);
      }
      if (takeProfitPrice !== null) {
        takeProfitLineRef.current =
          candlestickSeriesRef.current.createPriceLine({
            price: takeProfitPrice,
            color: "red",
            lineWidth: 1,
            lineStyle: 2, // Dashed line
            axisLabelVisible: true,
            title: `TP`,
          });
      }

      if (stopLossPrice !== null && stopLossLineRef.current) {
        candlestickSeriesRef.current.removePriceLine(stopLossLineRef.current);
      }

      if (stopLossPrice !== null) {
        stopLossLineRef.current = candlestickSeriesRef.current.createPriceLine({
          price: stopLossPrice,
          color: "red",
          lineWidth: 1,
          lineStyle: 2, // Dashed line
          axisLabelVisible: true,
          title: `SL`,
        });
      }
    }
  };

  //target zone highlight on an active trade
  const updateTargetZone = () => {
    if (!baselineSeriesRef.current) return;

    const baselineData = [];

    for (let i = 0; i < 10; i++) {
      const time = (Math.floor(Date.now() / 1000) + i) as Time; // Create timestamps incrementing every second
      const value = entryPrice;
      baselineData.push({ time, value });
    }

    baselineSeriesRef.current.setData(baselineData); // Update the baseline data with incremented values
  };

  //initialize the chart
  const initializeChart = () => {
    if (!chartContainerRef.current || chartRef.current) return;

    const chartElement = chartContainerRef.current;

    const chart = createChart(chartElement, {
      width: chartElement.clientWidth,
      height: chartElement.clientHeight,
      autoSize: false,
      rightPriceScale: {
        borderColor: "#ffffff00",
      },
      layout: {
        background: { color: theme.chart.background },
        textColor: theme.colors.text,
        attributionLogo: false,
      },
      grid: {
        vertLines: { color: theme.chart.gridLinesColor },
        horzLines: { color: theme.chart.gridLinesColor },
      },
      timeScale: {
        borderColor: "#ffffff00",
        borderVisible: true,
        visible: true,
        timeVisible: true,
        rightOffset: 5,
      },
    });

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: theme.chart.upColor,
      downColor: theme.chart.downColor,
      borderVisible: false,
      wickUpColor: theme.chart.wickUpColor,
      wickDownColor: theme.chart.wickDownColor,
    });

    const baselineSeries = chart.addBaselineSeries({
      baseValue: { type: "price", price: takeProfitPrice },
      topLineColor:
        positionSide === "long"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      topFillColor1:
        positionSide === "long"
          ? `${theme.chart.takeProfitColor}90`
          : `${theme.chart.stopLossColor}90`,
      topFillColor2:
        positionSide === "long"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomLineColor:
        positionSide === "long"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      bottomFillColor1:
        positionSide === "long"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomFillColor2:
        positionSide === "long"
          ? `${theme.chart.takeProfitColor}60`
          : `${theme.chart.stopLossColor}60`,
    });

    chartRef.current = chart;
    candlestickSeriesRef.current = candlestickSeries;
    baselineSeriesRef.current = baselineSeries;

    // Set up resize listener
    const resizeObserver = new ResizeObserver(() => {
      if (chartRef.current && chartContainerRef.current) {
        chartRef.current.resize(
          chartContainerRef.current.clientWidth,
          chartContainerRef.current.clientHeight
        );
      }
    });

    resizeObserver.observe(chartContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      chartRef.current?.remove();
      chartRef.current = null;
      candlestickSeriesRef.current = null;
    };
  };

  useEffect(() => {
    const cleanupChart = initializeChart();

    // Initial data fetch
    updateCandlestickData();
    updateTargetZone();

    // Fetch data every 10 seconds
    const intervalId = setInterval(() => {
      updateCandlestickData();
      updateTargetZone();
    }, 10000);

    return () => {
      cleanupChart?.();
      clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, entryPrice, takeProfitPrice]);
  return (
    <OngoingTradesContainer>
      <div>
        <div role="button" className="trader_details">
          <img src="/star-img.svg" alt="" />
          <article className="name_bio">
            <h3 className="name">Trader Name</h3>
            <p className="bio">Trader</p>
          </article>
        </div>
      </div>
      <ChartHeader>
        <label>
          <span>BTC-USDT</span>
        </label>
        <label>
          <span>pos: {positionSide}</span>
        </label>
      </ChartHeader>
      <ChartContainer ref={chartContainerRef} />
    </OngoingTradesContainer>
  );
};

export default OngoingTrades;

//dummy data //TODO: Remove this and fetch data from the server
const data: ICandlestickData[] = [
  {
    timestamp: "1734499440000",
    open: "217.9",
    high: "217.9",
    low: "217.9",
    close: "217.9",
    volume: "0.013767",
    quoteVolume: "2.9998293",
    closeTime: "2.9998293",
    numberOfTrades: "0",
  },
  {
    timestamp: "1734499380000",
    open: "217.72",
    high: "218.16",
    low: "217.72",
    close: "217.92",
    volume: "2011.282134",
    quoteVolume: "438584.15159166",
    closeTime: "438584.15159166",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734499320000",
    open: "217.55",
    high: "217.72",
    low: "217.55",
    close: "217.72",
    volume: "1328.038083",
    quoteVolume: "289048.497799",
    closeTime: "289048.497799",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734499260000",
    open: "217.32",
    high: "217.6",
    low: "217.3",
    close: "217.57",
    volume: "1200.438453",
    quoteVolume: "261015.67092859",
    closeTime: "261015.67092859",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734499200000",
    open: "217.24",
    high: "217.35",
    low: "217.2",
    close: "217.31",
    volume: "1163.613708",
    quoteVolume: "252825.12020907",
    closeTime: "252825.12020907",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734499140000",
    open: "217.45",
    high: "217.53",
    low: "217.29",
    close: "217.29",
    volume: "1830.512717",
    quoteVolume: "398054.89627511",
    closeTime: "398054.89627511",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734499080000",
    open: "217.44",
    high: "217.47",
    low: "217.37",
    close: "217.45",
    volume: "1436.83346",
    quoteVolume: "312432.2274391",
    closeTime: "312432.2274391",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734499020000",
    open: "217.43",
    high: "217.44",
    low: "217.29",
    close: "217.44",
    volume: "1727.104257",
    quoteVolume: "375429.34171669",
    closeTime: "375429.34171669",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498960000",
    open: "217.34",
    high: "217.63",
    low: "217.34",
    close: "217.44",
    volume: "2143.547284",
    quoteVolume: "466151.85727785",
    closeTime: "466151.85727785",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498900000",
    open: "217.17",
    high: "217.34",
    low: "216.96",
    close: "217.34",
    volume: "1115.701221",
    quoteVolume: "242199.07946144",
    closeTime: "242199.07946144",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498840000",
    open: "217.12",
    high: "217.18",
    low: "217.04",
    close: "217.17",
    volume: "610.419416",
    quoteVolume: "132550.16480291",
    closeTime: "132550.16480291",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498780000",
    open: "216.95",
    high: "217.22",
    low: "216.83",
    close: "217.16",
    volume: "971.68511",
    quoteVolume: "210811.5443836",
    closeTime: "210811.5443836",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498720000",
    open: "216.53",
    high: "216.92",
    low: "216.41",
    close: "216.92",
    volume: "1734.361529",
    quoteVolume: "375696.57962996",
    closeTime: "375696.57962996",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498660000",
    open: "216.46",
    high: "216.46",
    low: "216.3",
    close: "216.42",
    volume: "620.615278",
    quoteVolume: "134311.40283422",
    closeTime: "134311.40283422",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498600000",
    open: "216.53",
    high: "216.58",
    low: "216.31",
    close: "216.44",
    volume: "1520.234317",
    quoteVolume: "329090.75459727",
    closeTime: "329090.75459727",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498540000",
    open: "216.57",
    high: "216.66",
    low: "216.5",
    close: "216.6",
    volume: "895.704653",
    quoteVolume: "194025.8849292",
    closeTime: "194025.8849292",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498480000",
    open: "217.02",
    high: "217.02",
    low: "216.53",
    close: "216.56",
    volume: "1063.889407",
    quoteVolume: "230519.01884081",
    closeTime: "230519.01884081",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498420000",
    open: "217.09",
    high: "217.53",
    low: "217",
    close: "217.03",
    volume: "1134.598119",
    quoteVolume: "246354.04674277",
    closeTime: "246354.04674277",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498360000",
    open: "217.15",
    high: "217.5",
    low: "217.11",
    close: "217.46",
    volume: "627.399717",
    quoteVolume: "136362.61696023",
    closeTime: "136362.61696023",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498300000",
    open: "217.23",
    high: "217.24",
    low: "217.04",
    close: "217.05",
    volume: "871.481223",
    quoteVolume: "189240.11775318",
    closeTime: "189240.11775318",
    numberOfTrades: "1",
  },
  {
    timestamp: "1734498240000",
    open: "217.16",
    high: "217.24",
    low: "217.07",
    close: "217.21",
    volume: "1486.790772",
    quoteVolume: "322819.22319569",
    closeTime: "322819.22319569",
    numberOfTrades: "1",
  },
];
