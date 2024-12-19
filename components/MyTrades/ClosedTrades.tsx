import React from "react";
import {
  MyTradeContainer,
  TokenIcon
} from "../common/MyTradesContainer/styles";
import { useRouter } from "next/router";
// import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
// import { useQuery } from "@apollo/client";
// import { COPYTRADESINFO_QUERY } from "@/queries/copy-trade";

interface ClosedTradesProps {
  icon: string;
  tokenName: string;
  leverage: number;
  token: string;
  amount: number;
  income: number;
  percentage: number;
  status?: string;
  fees?: number;
  entryPrice?: number;
  exitPrice?: number;
  stopLoss?: number;
  takeProfit?: number;
}
const ClosedTrades = () => {
  const router = useRouter();

  // const { data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);

  // const {
  //   data: closedSalesData
  //   refetch: refetchclosedSalesData,
  //   loading: loadingclosedSalesData,
  //   error: closedSalesDataErrors
  // } = useQuery(COPYTRADESINFO_QUERY, {
  //   variables: {}
  // });

  // const userId = currentUserData?.currentUser?.id || null;

  // const closedTradesInformation = closedSalesData?.tradeInformation || [];

  // Filter trades with non-empty copyTrades
  // interface CopyTrade {
  //   userId: string;
  //   status: string;
  // }

  // interface TradeInformation {
  //   copyTrades: CopyTrade[];
  //   createdAt: string;
  // }

  // const filteredTrades: TradeInformation[] = closedTradesInformation
  //   .filter(
  //     (trade: TradeInformation) =>
  //       trade.copyTrades &&
  //       trade.copyTrades.some(
  //         (copyTrade: CopyTrade) =>
  //           copyTrade.userId === userId && copyTrade.status === "Completed"
  //       )
  //   )
  //   .sort(
  //     (a: TradeInformation, b: TradeInformation) =>
  //       new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  //   );

  const trades: ClosedTradesProps[] = [
    {
      icon: "/mytrades/icon.svg",
      tokenName: "BTCUSD",
      leverage: 3,
      token: "USDT",
      amount: 5.0,
      income: -5.288,
      percentage: +9.34,
      status: "Buy",
      fees: 0.01,
      entryPrice: 50000,
      exitPrice: 51000,
      stopLoss: 49000,
      takeProfit: 52000
    },
    {
      icon: "/mytrades/icon.svg",
      tokenName: "BTCUSD",
      leverage: 2,
      token: "USDT",
      amount: 10.0,
      income: +5.088,
      percentage: +9.34,
      status: "Sell",
      fees: 0.01,
      entryPrice: 50000,
      exitPrice: 51000,
      stopLoss: 49000,
      takeProfit: 52000
    },
    {
      icon: "/mytrades/icon.svg",
      tokenName: "BTCUSD",
      leverage: 1,
      token: "USDT",
      amount: 15.0,
      income: -5.288,
      percentage: -9.34,
      status: "Buy",
      fees: 0.01,
      entryPrice: 50000,
      exitPrice: 51000,
      stopLoss: 49000,
      takeProfit: 52000
    }
  ];
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexDirection: "column",
        width: "100%"
      }}
    >
      {trades.map((trade, index) => (
        <MyTradeContainer
          key={index}
          style={{ cursor: "pointer" }}
          onClick={() => router.push("/my-trades/mytradesdetails")}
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
                <img src="/mytrades/icon.svg" alt="Bitcoin" />
              </TokenIcon>
              <span className="token">{trade.tokenName}</span>
            </div>

            <div
              style={{
                display: "flex",
                gap: "17px",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <span className="amount">
                {trade.amount} {trade.token}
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
                    width: "67px",
                    background: "#303F47",
                    color: "rgba(255, 255, 255, 0.7)",
                    fontWeight: 400,
                    fontSize: "12px"
                  }}
                >
                  Leverage
                </div>
                <span className="leverage">X {trade.leverage}</span>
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
                  maxWidth: "50px",
                  // borderRadius: "6px",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  fontSize: "11px",
                  color: "#A7ABAD",
                  fontWeight: 700
                }}
              >
                Hilary Don
              </div>
              <div
                style={{
                  width: "47px",
                  height: "23px",
                  background:
                    trade.status === "Buy"
                      ? "rgba(40, 164, 112, 0.15)"
                      : "rgba(252, 66, 74, 0.15)",
                  padding: "5px 12px",
                  borderRadius: "6px",
                  color: trade.status === "Buy" ? "#28A470" : "#FC424A",
                  fontWeight: 500,
                  fontSize: "11px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
              >
                {trade.status}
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
                  color: trade.income > 0.0 ? "#28A745" : "#E73F3F"
                }}
              >
                ${trade.income}
              </span>
              <span
                className="percentage-change"
                style={{
                  color: trade.percentage > 0.0 ? "#28A745" : "#E73F3F"
                }}
              >
                {trade.percentage}%
              </span>
            </div>
          </div>
        </MyTradeContainer>
      ))}
    </div>
  );
};

export default ClosedTrades;
