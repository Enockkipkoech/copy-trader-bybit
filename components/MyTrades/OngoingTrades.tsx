/**
 * candleStick data also ref as KlineData in bybit
 */

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChartContainer, ChartHeader, OngoingTradesContainer } from "./styles";
import { createChart, IChartApi, ISeriesApi, Time } from "lightweight-charts";
import { ICandlestickData, positionSide } from "@/types/chart";
import { useTheme } from "styled-components";
import { useQuery } from "@apollo/client";
import { MyCopyTrades_With_KlineData } from "@/queries/copy-trade";
import ChartCardSkeleton from "../SkeletonLoader/chartCardSkeleton";
import NoDataFound from "../NoDataFound";
import { create } from "domain";

const OngoingTrades = () => {
  const theme = useTheme();
  const chartContainerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chartRefs = useRef<(IChartApi | null)[]>([]);
  const candlestickSeriesRefs = useRef<(ISeriesApi<"Candlestick"> | null)[]>(
    []
  );
  const priceLineRefs = useRef<(any | null)[]>([]);
  const stopLossLineRefs = useRef<(any | null)[]>([]);
  const takeProfitLineRefs = useRef<(any | null)[]>([]);
  const baselineSeriesRefs = useRef<(ISeriesApi<"Baseline"> | null)[]>([]);

  const [tradeCreatedAt, setTradeCreatedAt] = useState("");
  const [tradeData, setTradeData] = useState<{
    [key: number]: {
      entryPrice: number;
      takeProfitPrice: number;
      stopLossPrice: number;
      positionSide: "Buy" | "Sell";
    };
  }>({});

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
        console.log("Data refreshed successfully:", res);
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
      createdAt: item.TradeInformation.createdAt,
    };
  });

  // console.log("allCopyTradeInfor", allCopyTradeInfor);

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

  const updateCandlestickData = async (
    candleStickData: ICandlestickData[],
    index: number
  ) => {
    // if (!tradeData[index]) return;

    const candlestickData = await fetchCandlestickData(candleStickData);

    candlestickSeriesRefs.current[index]?.setData(candlestickData);

    if (candlestickSeriesRefs.current[index]) {
      candlestickSeriesRefs.current[index].setData(candlestickData);

      if (candlestickData.length > 0) {
        if (priceLineRefs.current[index]) {
          candlestickSeriesRefs.current[index].removePriceLine(
            priceLineRefs.current[index]
          );
        }
        priceLineRefs.current[index] = candlestickSeriesRefs.current[
          index
        ].createPriceLine({
          price: (tradeData[index] && tradeData[index].entryPrice!) ?? 0,
          color: theme.chart.upColor,
          lineWidth: 1,
          lineStyle: 1,
          axisLabelVisible: true,
          title: `Entry`,
        });
      }

      if (tradeData[index] !== null && takeProfitLineRefs.current[index]) {
        candlestickSeriesRefs.current[index].removePriceLine(
          takeProfitLineRefs.current[index]
        );
      }
      if (tradeData[index] !== null) {
        takeProfitLineRefs.current[index] = candlestickSeriesRefs.current[
          index
        ].createPriceLine({
          price: (tradeData[index] && tradeData[index]?.takeProfitPrice) ?? 0,
          color: theme.chart.upColor,
          lineWidth: 1,
          lineStyle: 1,
          axisLabelVisible: true,
          title: `TP`,
        });
      }

      if (tradeData[index] !== null && stopLossLineRefs.current[index]) {
        candlestickSeriesRefs.current[index].removePriceLine(
          stopLossLineRefs.current[index]
        );
      }

      if (tradeData[index] !== null) {
        stopLossLineRefs.current[index] = candlestickSeriesRefs.current[
          index
        ].createPriceLine({
          price: (tradeData[index] && tradeData[index].stopLossPrice) ?? 0,
          color: theme.chart.downColor,
          lineWidth: 1,
          lineStyle: 1,
          axisLabelVisible: true,
          title: `SL`,
        });
      }
    }
  };

  const updateTargetZone = (index: number) => {
    if (!baselineSeriesRefs.current[index]) return;

    const baselineData = [];

    for (let i = 0; i < 10; i++) {
      const time = (Math.floor(Date.now() / 1000) + i) as Time;
      const value = tradeData[index] && tradeData[index].entryPrice;
      baselineData.push({ time, value });
    }

    baselineSeriesRefs.current[index].setData(baselineData);
  };

  const initializeChart = (index: number) => {
    if (!chartContainerRefs.current[index] || chartRefs.current[index]) return;

    const chartElement = chartContainerRefs.current[index];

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
      baseValue: {
        type: "price",
        price: tradeData[index] && tradeData[index].takeProfitPrice,
      },
      topLineColor:
        tradeData[index] && tradeData[index].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      topFillColor1:
        tradeData[index] && tradeData[index].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}90`
          : `${theme.chart.stopLossColor}90`,
      topFillColor2:
        tradeData[index] && tradeData[index].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomLineColor:
        tradeData[index] && tradeData[index].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      bottomFillColor1:
        tradeData[index] && tradeData[index].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomFillColor2:
        tradeData[index] && tradeData[index].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}60`
          : `${theme.chart.stopLossColor}60`,
    });

    chartRefs.current[index] = chart;
    candlestickSeriesRefs.current[index] = candlestickSeries;
    baselineSeriesRefs.current[index] = baselineSeries;

    const resizeObserver = new ResizeObserver(() => {
      if (chartRefs.current[index] && chartContainerRefs.current[index]) {
        chartRefs.current[index].resize(
          chartContainerRefs.current[index].clientWidth,
          chartContainerRefs.current[index].clientHeight
        );
      }
    });

    resizeObserver.observe(chartContainerRefs.current[index]);

    return () => {
      resizeObserver.disconnect();
      chartRefs.current[index]?.remove();
      chartRefs.current[index] = null;
      candlestickSeriesRefs.current[index] = null;
    };
  };

  useEffect(() => {
    const cleanupChart = allCopyTradeInfor?.map((_item: any, index: number) =>
      initializeChart(index)
    );

    // Iterate through `allCopyTradeInfor` and set stop-loss and take-profit for each trade
    allCopyTradeInfor?.forEach((item: any, index: number) => {
      if (item.candleStick.length > 0) {
        // tradeData
        // setTradeData((prev) => ({
        //   ...prev,
        //   [index]: {
        //     entryPrice: item.entryPrice,
        //     takeProfitPrice: item.takeProfit,
        //     stopLossPrice: item.stopLoss,
        //     positionSide: item.position,
        //   },
        // }));

        // Update the chart data for the current trade
        updateCandlestickData(item.candleStick, index);
        updateTargetZone(index);
        setTradeCreatedAt(item.createdAt);
      }
    });

    const intervalId = setInterval(() => {
      allCopyTradeInfor?.forEach((item: any, index: number) => {
        if (item.candleStick.length > 0) {
          //tradeData
          setTradeData((prev) => ({
            ...prev,
            [index]: {
              entryPrice: item.entryPrice,
              takeProfitPrice: item.takeProfit,
              stopLossPrice: item.stopLoss,
              positionSide: item.position,
            },
          }));

          // Update the chart data for the current trade
          updateCandlestickData(item.candleStick, index);
          updateTargetZone(index);
          setTradeCreatedAt(item.createdAt);
        }
      });
    }, 10000); // Update every 10 seconds

    return () => {
      cleanupChart?.forEach((cleanup: any) => cleanup?.());
      clearInterval(intervalId);
    };
    // eslint-disable-next-line
  }, [theme, allCopyTradeInfor]);

  const memoizedCopyTradeInfor = useMemo(
    () => allCopyTradeInfor,
    [allCopyTradeInfor]
  );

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
      {memoizedCopyTradeInfor?.map(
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
                  <span>
                    pos:{" "}
                    {tradeData[index] && tradeData[index].positionSide === "Buy"
                      ? "long"
                      : "short"}
                  </span>
                </label>
              </ChartHeader>

              <ChartContainer
                ref={(el) => {
                  chartContainerRefs.current[index] = el;
                }}
              />
            </OngoingTradesContainer>
          )
      )}
    </>
  );
};

export default OngoingTrades;
