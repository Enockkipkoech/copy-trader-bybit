import React, { useEffect, useState } from "react";
import {
  MyTradeContainer,
  TokenIcon,
} from "../common/MyTradesContainer/styles";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { COPYTRADESINFO_QUERY } from "@/queries/copy-trade";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import NoDataFound from "../NoDataFound";
import ClosedTradeSkeleton from "../SkeletonLoader/CloseTradesSkeletone";
import { formattedDateTime } from "@/utils/formatTimeStamp";
import { TransactionsByDateWrapper } from "../Transactions/styles";
import { GoArrowUpRight, GoArrowDownLeft } from "react-icons/go";
import { Fade } from "react-awesome-reveal";

interface CopyTrade {
  id: string;
  status: string;
  netReturn: number;
  closedPnl: number;
  amount: number;
  userId: string;
  leverage: number;
  image: string;
  shiller: {
    name: string;
  };
}

interface Trade {
  token: string;
  entryPrice: number;
  tokenImage: string;
}

interface TradeInformation {
  id: string;
  unrealizedProfit: number;
  realizedProfit: number;
  totalInvestment: number;
  avgExitPrice: number;
  avgEntryPrice: number;
  status: string;
  copyTrades: CopyTrade[];
  trade: Trade;
  createdAt: string;
  updatedAt: string;
  bybitOrderId: string;
  side: string;
}

const ClosedTrades = () => {
  const [isrefreshing, setIsRefreshing] = useState(false);
  const router = useRouter();

  const { data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);

  const {
    data: closedSalesData,
    refetch: refetchclosedSalesData,
    loading: loadingclosedSalesData,
    // error: closedSalesDataErrors
  } = useQuery(COPYTRADESINFO_QUERY, {
    variables: {},
  });

  const userId = currentUserData?.currentUser?.id || null;

  const closedTradesInformation = closedSalesData?.tradeInformation || [];

  // Filter trades with non-empty copyTrades

  const filteredTrades: TradeInformation[] = closedTradesInformation
    .filter(
      (trade: TradeInformation) =>
        trade.copyTrades &&
        trade.copyTrades.some(
          (copyTrade: CopyTrade) =>
            copyTrade.userId === userId && copyTrade.status === "Completed"
        )
    )
    .sort(
      (a: TradeInformation, b: TradeInformation) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  useEffect(() => {
    const intervalId = setInterval(() => {
      refetchclosedSalesData();
    }, 40000); // Refetch every 40 seconds

    return () => clearInterval(intervalId);
  }, [refetchclosedSalesData]);

  // console.log("filteredTrades", filteredTrades);

  const groupClosedTradesByDate = (filteredTrades: TradeInformation[]) => {
    // Group transactions by date
    const grouped = filteredTrades.reduce<Record<string, TradeInformation[]>>(
      (groups, filteredTrades) => {
        const date = formattedDateTime(filteredTrades.createdAt, "date");
        if (!groups[date]) {
          groups[date] = [];
        }
        groups[date].push(filteredTrades);
        return groups;
      },
      {} as Record<string, TradeInformation[]>
    );

    // Convert the grouped result into an array of objects
    return Object.entries(grouped).map(([date, filteredTrades]) => ({
      date,
      filteredTrades,
    }));
  };

  // console.log("groups", groupClosedTradesByDate(filteredTrades));
  if (loadingclosedSalesData || isrefreshing) {
    return <ClosedTradeSkeleton />;
  } else if (filteredTrades.length === 0) {
    return (
      <NoDataFound
        description="No  closed trades available."
        action={async () => {
          setIsRefreshing(true);
          const res = await refetchclosedSalesData();
          if (res) {
            setIsRefreshing(false);
            // console.log(res);
          }
        }}
        actionText="refresh"
        loading={isrefreshing}
      />
    );
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <Fade cascade duration={300} style={{ zIndex: 1 }}>
        {groupClosedTradesByDate(filteredTrades).map(
          (tradeData, index: number) => (
            <TransactionsByDateWrapper
              key={index}
              index={index}
              $isClosedTrades
            >
              <header>
                {tradeData.date === formattedDateTime(Date.now(), "date")
                  ? "Today"
                  : tradeData.date}
              </header>
              {filteredTrades.map((trader, index) => (
                <MyTradeContainer
                  key={index}
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    router.push({
                      pathname: "/my-trades/mytradesdetails",
                      query: { bybitOrderId: trader.bybitOrderId },
                    })
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "flex-start",
                      height: "100%",
                      gap: "20px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "center",
                      }}
                    >
                      <TokenIcon>
                        <img src={trader.trade.tokenImage} alt="token" />
                      </TokenIcon>
                      <span className="token">
                        {trader?.trade?.token.replace("USDT", "")}
                        <span style={{ color: "#ffffff99" }}>USDT</span>
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: "7px",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span className="amount">
                        {(trader.copyTrades[0]?.amount).toFixed(3)}&nbsp;USDT
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          justifyContent: "center",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "4px 8px",
                            borderRadius: "24px",
                            width: "max-content",
                            background: "#303F47",
                            color: "rgba(255, 255, 255, 0.7)",
                            fontWeight: 400,
                            fontSize: "12px",
                          }}
                        >
                          Leverage
                        </div>
                        <span className="leverage">
                          X {trader.copyTrades[0]?.leverage}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      //   gap: "3px",
                      alignItems: "flex-end",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: "15px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          textTransform: "capitalize",
                          maxWidth: "40px",
                          whiteSpace: "nowrap",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          fontSize: "11px",
                          color: "#A7ABAD",
                          fontWeight: 700,
                        }}
                      >
                        {trader.copyTrades[0]?.shiller?.name}
                      </div>
                      <div
                        style={{
                          width: "max-content",
                          height: "23px",
                          background:
                            trader.side === "Buy"
                              ? "rgba(40, 164, 112, 0.15)"
                              : "rgba(252, 66, 74, 0.15)",
                          padding: "5px 8px",
                          borderRadius: "24px",
                          color:
                            trader.side === "Buy"
                              ? "rgba(0 255 148)"
                              : "#FC424A",
                          fontWeight: 500,
                          fontSize: "11px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          gap: "1px",
                        }}
                      >
                        {trader.side === "Buy" ? (
                          <GoArrowUpRight size={17} />
                        ) : (
                          <GoArrowDownLeft size={17} />
                        )}
                        {trader.side}
                      </div>
                    </div>

                    <div
                      style={{
                        gap: "3px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                      }}
                    >
                      <span
                        className="amount-change"
                        style={{
                          color:
                            trader.copyTrades[0]?.closedPnl > 0.0
                              ? "#28A745"
                              : "#E73F3F",
                        }}
                      >
                        {trader.copyTrades[0]?.closedPnl > 0 ? "+$" : "-$"}
                        <FormatWithSubscriptZeros
                          value={trader.copyTrades[0]?.closedPnl || 0}
                        />
                      </span>
                    </div>
                  </div>
                </MyTradeContainer>
              ))}
            </TransactionsByDateWrapper>
          )
        )}
      </Fade>
    </div>
  );
};

export default ClosedTrades;
