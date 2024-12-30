import React, { useEffect } from "react";
import {
  MyTradeContainer,
  TokenIcon
} from "../common/MyTradesContainer/styles";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { COPYTRADESINFO_QUERY } from "@/queries/copy-trade";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";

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
  const router = useRouter();

  const { data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);

  const {
    data: closedSalesData,
    refetch: refetchclosedSalesData
    // loading: loadingclosedSalesData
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

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexDirection: "column",
        width: "100%"
      }}
    >
      {filteredTrades.length > 0 ? (
        filteredTrades.map((trader, index) => (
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
                  {trader.copyTrades[0]?.closedPnl > 0.0 ? "+$" : "-$"}
                  {/* {FormatWithSubscriptZeros({
                    value: trader.copyTrades[0]?.closedPnl || 0
                  })} */}
                  <FormatWithSubscriptZeros
                    value={trader.copyTrades[0]?.closedPnl || 0}
                  />
                </span>
                {/* <span
                  className="percentage-change"
                  style={{
                    // color: trade.percentage > 0.0 ? "#28A745" : "#E73F3F"
                    color: "#28A745"
                  }}
                >
                  2%
                </span> */}
              </div>
            </div>
          </MyTradeContainer>
        ))
      ) : (
        <div
          style={{
            height: "25vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            alignContent: "center",
            width: "100%"
          }}
        >
          <span
            style={{
              color: "#575B66",
              fontWeight: 400,
              fontSize: "13px",
              fontFamily: "DM Sans"
            }}
          >
            No closed trades found.
          </span>
        </div>
      )}
    </div>
  );
};

export default ClosedTrades;
