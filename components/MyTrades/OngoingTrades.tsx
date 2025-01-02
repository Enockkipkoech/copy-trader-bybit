/**
 * candleStick data also ref as KlineData in bybit
 */

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import { ChartContainer, ChartHeader, OngoingTradesContainer } from "./styles";
import { createChart, IChartApi, ISeriesApi, Time } from "lightweight-charts";
import { ICandlestickData, positionSide } from "@/types/chart";
import { useTheme } from "styled-components";
import { useQuery } from "@apollo/client";
import { MyCopyTrades_With_KlineData } from "@/queries/copy-trade";
import ChartCardSkeleton from "../SkeletonLoader/chartCardSkeleton";
import NoDataFound from "../NoDataFound";

const OngoingTrades = () => {
  const theme = useTheme();
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const priceLineRef = useRef<any | null>(null);
  const stopLossLineRef = useRef<any | null>(null);
  const takeProfitLineRef = useRef<any | null>(null);
  const baselineSeriesRef = useRef<ISeriesApi<"Baseline"> | null>(null);

  const [positionSide, setPositionSide] = useState<positionSide>("Buy");
  const [entryPrice, setEntryPrice] = useState(0);
  const [takeProfitPrice, setTakeProfitPrice] = useState(0);
  const [stopLossPrice, setStopLossPrice] = useState(0);
  const [markersSeries, setMarkersSeries] = useState([{}]);

  const [isrefreshing, setIsRefreshing] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const {
    data: CandlestickData,
    loading,
    error,
    refetch,
  } = useQuery(MyCopyTrades_With_KlineData, {
    variables: { where: { status: "Ongoing" } },
  });

  useEffect(() => {
    // Refetch every 20 second
    const interval = setInterval(() => {
      refetch();
    }, 20000);
    return () => clearInterval(interval);
  }, [refetch]);

  const handleAction = async () => {
    if (clickCount >= 5) return; // Stop further retries after 5 clicks

    setIsRefreshing(true);
    setClickCount((prev) => prev + 1); // Increment click count

    try {
      const res = await refetch(); // Attempt to refresh the data
      if (res) {
        // console.log("Data refreshed successfully:");
      } else {
        console.log("No data found.");
      }
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const allCopyTradeInfor = CandlestickData?.myCopyTrades?.map((item: any) => {
    return {
      Trader: item.shiller,
      position: item.TradeInformation.side,
      stopLoss: item.TradeInformation.stopLoss,
      takeProfit: item.TradeInformation.takeProfit,
      entryPrice: item.TradeInformation.avgEntryPrice,
      candleStick: item.TradeInformation.trade.klineData,
      symbol: item.TradeInformation.trade.klineData[0]?.symbol,
      createdAt: item.TradeInformation.trade.klineData[0]?.createdAt,
    };
  });

  console.log("allCopyTradeInfor", allCopyTradeInfor);

  const fetchCandlestickData = async (data: ICandlestickData[]) => {
    try {
      const transformedData = data.map((item) => ({
        time: Math.floor(Number(item.startTime) / 1000) as Time,
        open: parseFloat(item.openPrice),
        high: parseFloat(item.highPrice),
        low: parseFloat(item.lowPrice),
        close: parseFloat(item.closePrice),
      }));

      // Sort data by time
      transformedData.sort((a: any, b: any) => a.time - b.time);

      // Check for duplicate timestamps
      for (let i = 1; i < transformedData.length; i++) {
        if (transformedData[i].time === transformedData[i - 1].time) {
          // console.error("Duplicate timestamp found", transformedData[i]);
          transformedData.splice(i, 1); // Remove the duplicate
          i--; // Adjust the index
        }
      }

      return transformedData;
    } catch (error) {
      console.error("Failed to fetch data", error);
      return [];
    }
  };
  // console.log(markersSeries);

  const updateCandlestickData = async (candleStickData: ICandlestickData[]) => {
    const candlestickData = await fetchCandlestickData(candleStickData);

    candlestickSeriesRef.current?.setData(candlestickData);

    // candlestickSeriesRef.current?.setMarkers(markersSeries);

    if (candlestickSeriesRef.current) {
      candlestickSeriesRef.current.setData(candlestickData);

      if (candlestickData.length > 0) {
        if (priceLineRef.current) {
          candlestickSeriesRef.current.removePriceLine(priceLineRef.current);
        }
        priceLineRef.current = candlestickSeriesRef.current.createPriceLine({
          price: entryPrice,
          color: theme.chart.upColor,
          lineWidth: 1,
          lineStyle: 1,
          axisLabelVisible: true,
          title: `Entry`,
        });
      }

      if (takeProfitPrice !== null && takeProfitLineRef.current) {
        candlestickSeriesRef.current.removePriceLine(takeProfitLineRef.current);
      }
      if (takeProfitPrice !== null) {
        takeProfitLineRef.current =
          candlestickSeriesRef.current.createPriceLine({
            price: takeProfitPrice,
            color: theme.chart.upColor,
            lineWidth: 1,
            lineStyle: 1,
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
          color: theme.chart.downColor,
          lineWidth: 1,
          lineStyle: 1,
          axisLabelVisible: true,
          title: `SL`,
        });
      }
    }
  };

  const updateTargetZone = () => {
    if (!baselineSeriesRef.current) return;

    const baselineData = [];

    for (let i = 0; i < 10; i++) {
      const time = (Math.floor(Date.now() / 1000) + i) as Time;
      const value = entryPrice;
      baselineData.push({ time, value });
    }

    baselineSeriesRef.current.setData(baselineData);
  };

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
        positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      topFillColor1:
        positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}90`
          : `${theme.chart.stopLossColor}90`,
      topFillColor2:
        positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomLineColor:
        positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      bottomFillColor1:
        positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomFillColor2:
        positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}60`
          : `${theme.chart.stopLossColor}60`,
    });

    chartRef.current = chart;
    candlestickSeriesRef.current = candlestickSeries;
    baselineSeriesRef.current = baselineSeries;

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

    // Iterate through `allCopyTradeInfor` and set stop-loss and take-profit for each trade
    allCopyTradeInfor?.forEach((item: any) => {
      if (item.candleStick.length > 0) {
        // Set stop-loss and take-profit prices for the current trade
        setStopLossPrice(item.stopLoss);
        setTakeProfitPrice(item.takeProfit);
        setEntryPrice(item.entryPrice);
        setPositionSide(item.position);

        // setMarkersSeries([
        //   {
        //     time: Math.floor(1735568100000 / 1000) as Time,
        //     position: "aboveBar",
        //     color: "#f68410",
        //     shape: "circle",
        //     text: "sell",
        //   },
        // ]);

        // Update the chart data for the current trade
        updateCandlestickData(item.candleStick);
        updateTargetZone();
      }
    });

    const intervalId = setInterval(() => {
      allCopyTradeInfor?.forEach((item: any) => {
        if (item.candleStick.length > 0) {
          // Set stop-loss and take-profit prices for the current trade
          setStopLossPrice(item.stopLoss);
          setTakeProfitPrice(item.takeProfit);
          setEntryPrice(item.entryPrice);
          setPositionSide(item.position);
          // setMarkersSeries([
          //   {
          //     time: 1735568224,
          //     position: "aboveBar",
          //     color: "#f68410",
          //     shape: "circle",
          //     text: "sell",
          //   },
          // ]);

          // Update the chart data for the current trade
          updateCandlestickData(item.candleStick);
          updateTargetZone();
        }
      });
    }, 10000); // Update every 10 seconds

    return () => {
      cleanupChart?.();
      clearInterval(intervalId);
    };
    // eslint-disable-next-line
  }, [theme, entryPrice, takeProfitPrice, stopLossPrice, allCopyTradeInfor]);

  if (loading || isrefreshing) {
    return <ChartCardSkeleton />;
  } else if (
    !allCopyTradeInfor ||
    allCopyTradeInfor.every((item: any) => item.candleStick.length === 0)
  ) {
    return (
      <NoDataFound
        description="No active trades"
        action={clickCount < 5 ? handleAction : undefined}
        actionText={clickCount < 5 ? "Refresh" : undefined}
        loading={isrefreshing}
      />
    );
  }

  return (
    <>
      {allCopyTradeInfor?.map(
        (item: any, index: number) =>
          item.candleStick.length > 0 && (
            <OngoingTradesContainer key={index}>
              <div>
                <div role="button" className="trader_details">
                  <img src={item.Trader?.photo} alt="" />
                  <article className="name_bio">
                    <h3 className="name">{item.Trader?.name}</h3>
                    <p className="bio">Trader</p>
                  </article>
                </div>
              </div>
              <ChartHeader>
                <label>
                  <span>{item.symbol}</span>
                </label>
                <label>
                  <span>pos: {positionSide === "Buy" ? "long" : "short"}</span>
                </label>
              </ChartHeader>

              <ChartContainer ref={chartContainerRef} />
            </OngoingTradesContainer>
          )
      )}
    </>
  );
};

export default OngoingTrades;
