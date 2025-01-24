import React, { useEffect, useState } from "react";
import {
  MyTradeContainer,
  TokenIcon
} from "../common/MyTradesContainer/styles";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { COPYTRADESINFO_QUERY } from "@/queries/copy-trade";
// import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import NoDataFound from "../NoDataFound";
import ClosedTradeSkeleton from "../SkeletonLoader/CloseTradesSkeletone";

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

// Utility function to format the value
export function formatValue(value: number) {
  const isNegative = value < 0;
  const absoluteValue = Math.abs(value);

  let formattedValue: string;

  if (absoluteValue === 0) {
    formattedValue = absoluteValue.toFixed(2);
  } else if (absoluteValue >= 1) {
    formattedValue = (Math.floor(absoluteValue * 100) / 100).toFixed(2);
  } else if (absoluteValue >= 0.1) {
    formattedValue = (Math.floor(absoluteValue * 10000) / 10000).toFixed(4);
  } else if (absoluteValue >= 0.001) {
    formattedValue = (Math.floor(absoluteValue * 1000000) / 1000000).toFixed(6);
  } else if (absoluteValue >= 0.0001) {
    formattedValue = (Math.floor(absoluteValue * 10000000) / 10000000).toFixed(7);
  } else {
    // Handle values smaller than 0.0001
    const valueString = absoluteValue.toString();
    const leadingZeros = -Math.floor(Math.log(Number(valueString)) / Math.log(10) + 1);
    const significantDigits = String(Number(valueString) * 10 ** leadingZeros)
      .replace("0.", "")
      .slice(0, 3);

    formattedValue = `0.0${
      leadingZeros > 0
        ? `<sub style="font-size: 0.8em; font-style:italic; vertical-align: sub; color: #D6FC32;">${leadingZeros}</sub>`
        : ""
    }${significantDigits}`;
  }

  // Add the negative sign back if the original value was negative
  return isNegative ? `${formattedValue}` : formattedValue;
}
const ClosedTrades = () => {
  const [isrefreshing, setIsRefreshing] = useState(false);
  const router = useRouter();

  const { data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);

  const {
    data: closedSalesData,
    refetch: refetchclosedSalesData,
    loading: loadingclosedSalesData
    // error: closedSalesDataErrors
  } = useQuery(COPYTRADESINFO_QUERY, {
    variables: {}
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

  console.log("filteredTrades", filteredTrades);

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
        width: "100%"
      }}
    >
      {filteredTrades.map((trader, index) => (
        <MyTradeContainer
          key={index}
          style={{ cursor: "pointer" }}
          onClick={() =>
            router.push({
              pathname: "/my-trades/mytradesdetails",
              query: { bybitOrderId: trader.bybitOrderId }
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
              gap: "20px"
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center"
              }}
            >
              <TokenIcon>
                <img src={trader.trade.tokenImage} alt="token" />
              </TokenIcon>
              <span className="token">{trader?.trade?.token}</span>
            </div>

            <div
              style={{
                display: "flex",
                gap: "7px",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <span className="amount">
                {(trader.copyTrades[0]?.amount).toFixed(4)}
                USDT
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  justifyContent: "center"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    width: "60px",
                    background: "#303F47",
                    color: "rgba(255, 255, 255, 0.7)",
                    fontWeight: 400,
                    fontSize: "12px"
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
              height: "100%"
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "15px"
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  // padding: "5px 12px",
                  // background: "#303F47",
                  // borderRadius: "6px",
                  textTransform: "capitalize",
                  maxWidth: "40px",
                  // borderRadius: "6px",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  fontSize: "11px",
                  color: "#A7ABAD",
                  fontWeight: 700
                }}
              >
                {trader.copyTrades[0]?.shiller?.name}
              </div>
              <div
                style={{
                  width: "47px",
                  height: "23px",
                  background:
                    trader.side === "Buy"
                      ? "rgba(40, 164, 112, 0.15)"
                      : "rgba(252, 66, 74, 0.15)",
                  padding: "5px 12px",
                  borderRadius: "6px",
                  color: trader.side === "Buy" ? "#28A470" : "#FC424A",
                  fontWeight: 500,
                  fontSize: "11px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
              >
                {trader.side}
              </div>
            </div>

            <div
              style={{
                gap: "3px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end"
              }}
            >
              <span
                className="amount-change"
                style={{
                  color:
                    trader.copyTrades[0]?.closedPnl > 0.0
                      ? "#28A745"
                      : "#E73F3F"
                }}
              >
                {trader.copyTrades[0]?.closedPnl > 0 ? "+$" : "-$"}
                {/* <FormatWithSubscriptZeros
                  value={trader.copyTrades[0]?.closedPnl || 0}
                /> */}
                {/* {Math.abs(parseFloat((trader.copyTrades[0]?.closedPnl || 0).toString())).toFixed(10)} */}
                <span
                  dangerouslySetInnerHTML={{
                    __html: formatValue(trader.copyTrades[0]?.closedPnl || 0)
                  }}
                />
                
              </span>
            </div>
          </div>
        </MyTradeContainer>
      ))}
    </div>
  );
};

export default ClosedTrades;
