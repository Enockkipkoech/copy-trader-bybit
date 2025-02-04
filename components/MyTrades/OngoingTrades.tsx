/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ChartContainer, ChartHeader, OngoingTradesContainer } from "./styles";
import { createChart, IChartApi, ISeriesApi, Time } from "lightweight-charts";
import { ICandlestickData, positionSide } from "@/types/chart";
import { useTheme } from "styled-components";
import { useQuery } from "@apollo/client";
import { MyCopyTrades_With_KlineData } from "@/queries/copy-trade";
import ChartCardSkeleton from "../SkeletonLoader/chartCardSkeleton";
import NoDataFound from "../NoDataFound";
import { GoArrowUpRight, GoArrowDownLeft } from "react-icons/go";

interface TradeInfor {
  entryPrice: number;
  takeProfitPrice: number;
  stopLossPrice: number;
  positionSide: string;
}

const OngoingTrades = () => {
  const theme = useTheme();
  const chartContainerRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const chartRefs = useRef<Record<number, IChartApi | null>>({});
  const candlestickSeriesRefs = useRef<
    Record<number, ISeriesApi<"Candlestick"> | null>
  >({});
  const priceLineRefs = useRef<Record<number, any | null>>({});
  const stopLossLineRefs = useRef<Record<number, any | null>>({});
  const takeProfitLineRefs = useRef<Record<number, any | null>>({});
  const baselineSeriesRefs = useRef<
    Record<number, ISeriesApi<"Baseline"> | null>
  >({});

  const [tradeCreatedAt, setTradeCreatedAt] = useState("");
  const [tradeUpdatedAt, setTradeUpdatedAt] = useState("");
  const [tradeData, setTradeData] = useState<Record<number, TradeInfor>>({});
  const [candlestickData, setCandlestickData] = useState<
    Record<string, ICandlestickData[]>
  >({});
  const [isLoadingCandles, setIsLoadingCandles] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const {
    data: CandlestickData,
    loading,
    error,
    refetch,
  } = useQuery(MyCopyTrades_With_KlineData, {
    variables: { where: { status: "Ongoing" } },
  });

  //useEffect refetch every 20 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 20000);

    return () => clearInterval(interval);
  }, [refetch]);

  const handleAction = useCallback(() => {
    if (isRefreshing) return; // Prevent multiple refreshes at once
    setClickCount((prevCount) => prevCount + 1);

    setIsRefreshing(true);
    refetch().finally(() => {
      setTimeout(() => {
        setIsRefreshing(false);
      }, 2500); // Stay for about 2.5 second
    });
  }, [refetch, isRefreshing]);

  //TODO: Fetch candlestick data for a given symbol
  const fetchCandlestickBySymbol = async (symbol: string) => {
    try {
      setIsLoadingCandles(true);
      const response = await fetch(` /api/candlesticks?instId=${symbol}`);
      const data = await response.json();
      setCandlestickData((prevData) => ({
        ...prevData,
        [symbol]: data,
      }));
      setIsLoadingCandles(false);
    } catch (error) {
      setIsLoadingCandles(false);
      console.error(`Failed to fetch candlestick data for ${symbol}`, error);
    }
  };

  //TODO: use this useEffect to fetch candlestick data for all symbols

  // useEffect(() => {
  //   const fetchAllCandlestickData = async () => {
  //     if (!CandlestickData?.myCopyTrades) return;

  //     const fetchPromises = CandlestickData.myCopyTrades.map(
  //       async (item: any) => {
  //         const symbol = item.TradeInformation.trade.klineData[0]?.symbol;
  //         if (symbol) {
  //           await fetchCandlestickBySymbol(symbol);
  //         }
  //       }
  //     );

  //     await Promise.all(fetchPromises);
  //   };

  //   fetchAllCandlestickData();

  //   // Refetch candlestick data every 20 seconds
  //   const interval = setInterval(fetchAllCandlestickData, 20000);

  //   return () => clearInterval(interval);
  // }, [CandlestickData]);

  const allCopyTradeInfor = useMemo(() => {
    return CandlestickData?.myCopyTrades
      ?.map((item: any) => {
        const symbol = item.TradeInformation.trade.klineData[0]?.symbol;

        return {
          Trader: item.shiller,
          position: item.TradeInformation.side,
          stopLoss: item.TradeInformation.stopLoss,
          takeProfit: item.TradeInformation.takeProfit,
          entryPrice: item.TradeInformation.avgEntryPrice,
          //TODO: replace this with the actual candlestick data from /api/candlesticks?instId={symbol}
          // candleStick:
          //   candlestickData[symbol] || item.TradeInformation.trade.klineData,
          candleStick: item.TradeInformation.trade.klineData,
          symbol,
          createdAt: item.TradeInformation.createdAt,
          updatedAt: item.TradeInformation.trade.klineData[0]?.startTime,
          tokenImage: item.TradeInformation.trade.tokenImage,
        };
      })
      .slice()
      .sort(
        (a: any, b: any) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [CandlestickData]);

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
    traderId: number
  ) => {
    // if (!tradeData[traderId]) return;

    const candlestickData = await fetchCandlestickData(candleStickData);

    candlestickSeriesRefs.current[traderId]?.setData(candlestickData);

    if (candlestickSeriesRefs.current[traderId]) {
      candlestickSeriesRefs.current[traderId].setData(candlestickData);

      if (candlestickData.length > 0) {
        if (tradeData[traderId] && priceLineRefs.current[traderId]) {
          candlestickSeriesRefs.current[traderId].removePriceLine(
            priceLineRefs.current[traderId]
          );
        }

        if (
          tradeData[traderId] &&
          tradeData[traderId].entryPrice !== null &&
          tradeData[traderId].entryPrice !== 0
        ) {
          priceLineRefs.current[traderId] = candlestickSeriesRefs.current[
            traderId
          ].createPriceLine({
            price: tradeData[traderId].entryPrice!,
            color: theme.chart.upColor,
            lineWidth: 1,
            lineStyle: 1,
            axisLabelVisible: true,
            title: `Entry`,
          });
        }
      }

      if (tradeData[traderId] && takeProfitLineRefs.current[traderId]) {
        candlestickSeriesRefs.current[traderId].removePriceLine(
          takeProfitLineRefs.current[traderId]
        );
      }
      if (
        tradeData[traderId] &&
        tradeData[traderId].takeProfitPrice !== null &&
        tradeData[traderId].takeProfitPrice !== 0
      ) {
        takeProfitLineRefs.current[traderId] = candlestickSeriesRefs.current[
          traderId
        ].createPriceLine({
          price: tradeData[traderId].takeProfitPrice!,
          color: theme.chart.upColor,
          lineWidth: 1,
          lineStyle: 1,
          axisLabelVisible: true,
          title: `TP`,
        });
      }

      if (
        tradeData[traderId] &&
        stopLossLineRefs.current[traderId] &&
        tradeData[traderId].stopLossPrice !== null
      ) {
        candlestickSeriesRefs.current[traderId].removePriceLine(
          stopLossLineRefs.current[traderId]
        );
      }

      if (
        tradeData[traderId] &&
        tradeData[traderId].stopLossPrice !== null &&
        tradeData[traderId].stopLossPrice !== 0
      ) {
        stopLossLineRefs.current[traderId] = candlestickSeriesRefs.current[
          traderId
        ].createPriceLine({
          price: tradeData[traderId].stopLossPrice,
          color: theme.chart.downColor,
          lineWidth: 1,
          lineStyle: 1,
          axisLabelVisible: true,
          title: `SL`,
        });
      }
    }
  };

  const updateTargetZone = (traderId: number) => {
    if (!baselineSeriesRefs.current[traderId]) return;

    // Check if any of the key values are 0, and return early if so
    const trade = tradeData[traderId];
    if (
      !trade ||
      trade.entryPrice === 0 ||
      trade.takeProfitPrice === 0 ||
      trade.stopLossPrice === 0
    ) {
      baselineSeriesRefs.current[traderId].setData([]); // Clear baseline data
      return;
    }

    const baselineData = [];
    const endTime = Math.floor(Date.now() / 1000); // Current time in seconds
    const startTime = endTime - 10; // Last 10 seconds

    for (let i = startTime; i <= endTime; i += 1) {
      const time = i as Time;
      const value = trade.entryPrice;
      baselineData.push({ time, value });
    }

    baselineSeriesRefs.current[traderId].setData(baselineData);
  };

  const initializeChart = (traderId: number) => {
    if (!chartContainerRefs.current[traderId] || chartRefs.current[traderId])
      return;

    const chartElement = chartContainerRefs.current[traderId];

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
        price: tradeData[traderId] && tradeData[traderId].takeProfitPrice,
      },
      topLineColor:
        tradeData[traderId] && tradeData[traderId].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      topFillColor1:
        tradeData[traderId] && tradeData[traderId].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}90`
          : `${theme.chart.stopLossColor}90`,
      topFillColor2:
        tradeData[traderId] && tradeData[traderId].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomLineColor:
        tradeData[traderId] && tradeData[traderId].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}`
          : `${theme.chart.stopLossColor}`,
      bottomFillColor1:
        tradeData[traderId] && tradeData[traderId].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}10`
          : `${theme.chart.stopLossColor}10`,
      bottomFillColor2:
        tradeData[traderId] && tradeData[traderId].positionSide === "Buy"
          ? `${theme.chart.takeProfitColor}60`
          : `${theme.chart.stopLossColor}60`,
    });

    chartRefs.current[traderId] = chart;
    candlestickSeriesRefs.current[traderId] = candlestickSeries;
    baselineSeriesRefs.current[traderId] = baselineSeries;

    const resizeObserver = new ResizeObserver(() => {
      if (chartRefs.current[traderId] && chartContainerRefs.current[traderId]) {
        chartRefs.current[traderId].resize(
          chartContainerRefs.current[traderId].clientWidth,
          chartContainerRefs.current[traderId].clientHeight
        );
      }
    });

    resizeObserver.observe(chartContainerRefs.current[traderId]);

    return () => {
      resizeObserver.disconnect();
      chartRefs.current[traderId]?.remove();
      chartRefs.current[traderId] = null;
      candlestickSeriesRefs.current[traderId] = null;
    };
  };

  useEffect(() => {
    if (!allCopyTradeInfor || allCopyTradeInfor.length === 0) return;

    // Initialize charts
    const cleanupChart = allCopyTradeInfor.map((item: any) => {
      return initializeChart(item.Trader.id);
    });

    // Prepare and set initial trade data
    allCopyTradeInfor.forEach((item: any) => {
      if (item.candleStick.length > 0) {
        const initialTradeData: Record<number, TradeInfor> = {
          [item.Trader.id]: {
            entryPrice: item.entryPrice,
            takeProfitPrice: item.takeProfit,
            stopLossPrice: item.stopLoss,
            positionSide: item.position,
          },
        };
        updateCandlestickData(item.candleStick, item.Trader.id);
        updateTargetZone(item.Trader.id);
        setTradeCreatedAt(item.createdAt);
        setTradeUpdatedAt(item.updatedAt);
        setTradeData((prevData) => ({ ...prevData, ...initialTradeData })); // Batch update trade data
      }
    });

    // Interval to periodically update trade data
    const intervalId = setInterval(() => {
      allCopyTradeInfor.forEach((item: any) => {
        if (item.candleStick.length > 0) {
          const updatedTradeData: Record<number, TradeInfor> = {
            [item.Trader.id]: {
              entryPrice: item.entryPrice,
              takeProfitPrice: item.takeProfit,
              stopLossPrice: item.stopLoss,
              positionSide: item.position,
            },
          };
          updateCandlestickData(item.candleStick, item.Trader.id);
          updateTargetZone(item.Trader.id);
          setTradeCreatedAt(item.createdAt);
          setTradeData((prevData) => ({ ...prevData, ...updatedTradeData })); // Batch update trade data
          setTradeUpdatedAt(item.updatedAt);
        }
      });
    }, 10000); // Update every 10 seconds

    // Cleanup on unmount
    return () => {
      cleanupChart.forEach((cleanup: any) => cleanup?.());
      clearInterval(intervalId);
    };
    // eslint-disable-next-line
  }, [theme, allCopyTradeInfor, tradeCreatedAt, tradeUpdatedAt]);

  const memoizedCopyTradeInfor = useMemo(
    () => allCopyTradeInfor,
    [allCopyTradeInfor]
  );

  if (loading || isRefreshing) {
    return <ChartCardSkeleton />;
  } else if (
    !allCopyTradeInfor ||
    allCopyTradeInfor.every((item: any) => item.candleStick.length === 0)
  ) {
    return (
      <NoDataFound
        lottieSrc="https://lottie.host/81ca1434-961a-494c-9203-78c363f3322f/emKvLB5yx5.lottie"
        description="No active trades available"
        action={clickCount < 5 ? handleAction : undefined}
        actionText={clickCount < 5 ? "Refresh" : undefined}
        loading={isRefreshing}
      />
    );
  }

  return (
    <>
      {memoizedCopyTradeInfor.map((item: any) => {
        if (item.candleStick.length === 0) return null;
        const positionSide = tradeData[item.Trader.id]?.positionSide;
        const isBuy = positionSide === "Buy";
        const uniquieId = item.Trader.id;

        return (
          <OngoingTradesContainer key={uniquieId}>
            <div>
              <div role="button" className="trader_details">
                <img src={item.Trader?.photo} alt="trader" />
                <article className="name_bio">
                  <h3 className="name">{item.Trader?.name}</h3>
                  <p className="bio">Trader</p>
                </article>
              </div>
            </div>
            <ChartHeader>
              <label>
                <img src={item.tokenImage} alt={item.symbol} />
                <span>
                  {item.symbol.replace("USDT", "")}
                  <span className="usdt">USDT</span>
                </span>
              </label>
              <label style={{ background: isBuy ? "#02C17315" : "#F83F5B15" }}>
                {isBuy ? (
                  <GoArrowUpRight
                    style={{
                      color: "#02C173",
                      fontSize: "18px",
                    }}
                  />
                ) : (
                  <GoArrowDownLeft
                    style={{
                      color: "#F83F5B",
                      fontSize: "18px",
                    }}
                  />
                )}
                <span style={{ color: isBuy ? "#02C173" : "#F83F5B" }}>
                  {isBuy ? "long" : "short"}
                </span>
              </label>
            </ChartHeader>

            <ChartContainer
              ref={(el) => {
                chartContainerRefs.current[item.Trader.id] = el;
              }}
            />
          </OngoingTradesContainer>
        );
      })}
    </>
  );
};

export default OngoingTrades;
