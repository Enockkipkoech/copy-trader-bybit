import { TokenIcon } from "@/components/common/MyTradesContainer/styles";
import Layout from "@/components/Layout";
import MyTradesModal from "@/components/Modals/MyTradesModal";
import {
  MyTradeDetailsFlexColumn,
  MyTradeDetailsContainer,
  MyTradeDetailsFlex
} from "@/components/MyTrades/styles";
import { COPYTRADESINFO_QUERY } from "@/queries/copy-trade";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { useQuery } from "@apollo/client";
import { useRouter } from "next/router";
import React, { useState } from "react";

const MyTradeDetails = () => {
  const [showModal, setShowModal] = useState(false);

  const router = useRouter();
  const { bybitOrderId } = router.query;

  const { data, loading, error } = useQuery(COPYTRADESINFO_QUERY, {
    variables: { where: { bybitOrderId } },
    skip: !bybitOrderId
  });
  const handlesCloseModal = () => {
    setShowModal(false);
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  if (loading)
    return (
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
            color: "#FFFFFF",
            fontWeight: 400,
            fontSize: "13px",
            fontFamily: "DM Sans"
          }}
        >
          Loading...
        </span>
      </div>
    );

  if (error) return <p>Error: {error.message}</p>;
  const tradeInformation = data?.tradeInformation;

  if (!tradeInformation || tradeInformation.length === 0) {
    return (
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
          No closed trades details found!.
        </span>
      </div>
    );
  }
  const trader = tradeInformation[0];
  return (
    <Layout>
      <MyTradeDetailsFlexColumn>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "33px",
            marginTop: "47px",
            marginBottom: "10px"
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
              <img
                src={
                  trader.trade.tokenImage || (
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "#BAC2CC"
                      }}
                    ></div>
                  )
                }
                alt={trader.status}
              />
            </TokenIcon>
            <span className="token">{trader?.trade.token}</span>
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
              justifyContent: "center"
            }}
          >
            {trader.side}
          </div>
        </div>
        <MyTradeDetailsContainer>
          <MyTradeDetailsFlex>
            <span className="pnl-text">Realized PNL</span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px"
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  textTransform: "capitalize",
                  maxWidth: "50px",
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
                onClick={() => handleOpenModal()}
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#00D25B26",
                  borderRadius: "40px",
                  color: "#28A470",
                  fontWeight: 500,
                  fontSize: "11px",
                  cursor: "pointer",
                  width: "22px",
                  height: "22px",
                  justifyContent: "center"
                }}
              >
                <img src="/mytrades/detail.svg" alt="plus" />
              </div>
            </div>
          </MyTradeDetailsFlex>
          <MyTradeDetailsFlex>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px"
              }}
            >
              <span
                style={{
                  fontSize: "32px",
                  fontWeight: 400,
                  lineHeight: "41.6px",
                  color:
                    trader.copyTrades[0]?.closedPnl > 0.0
                      ? "#28A745"
                      : "#E73F3F"
                }}
              >
                {trader.copyTrades[0]?.closedPnl > 0.0 ? "+$" : "-$"}
                {/* {(trader.copyTrades[0]?.closedPnl || 0).toFixed(6)} */}
                {/* {FormatWithSubscriptZeros({
                  value: parseFloat(trader.copyTrades[0]?.closedPnl || 0)
                })} */}
                <FormatWithSubscriptZeros
                  value={parseFloat(trader.copyTrades[0]?.closedPnl || 0)}
                />
              </span>
              {/* <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: "58px",
                  height: "26px",
                  background: "#00D25B26",
                  borderRadius: "6px",
                  fontSize: "10px",
                  fontWeight: 400,
                  lineHeight: "13px",
                  color: "#02C173",
                  padding: "5px 12px"
                }}
              >
                +9.34%
              </div> */}
            </div>
          </MyTradeDetailsFlex>
        </MyTradeDetailsContainer>
        <MyTradeDetailsContainer style={{ gap: "6px" }}>
          {/* <MyTradeDetailsFlex>
            <span className="title">Fees</span>
            <span className="value">$0.8</span>
          </MyTradeDetailsFlex> */}
          <MyTradeDetailsFlex>
            <span className="title">Entry price</span>
            <span className="value">
              ${" "}
              {/* {FormatWithSubscriptZeros({
                value: trader.trade?.entryPrice
              })} */}
              <FormatWithSubscriptZeros value={trader.trade?.entryPrice} />
            </span>
          </MyTradeDetailsFlex>
          <MyTradeDetailsFlex>
            <span className="title">Exit Price</span>
            <span className="value">
              $
              {/* {FormatWithSubscriptZeros({
                value: trader.avgExitPrice
              })} */}
              <FormatWithSubscriptZeros value={trader.avgExitPrice} />
            </span>
          </MyTradeDetailsFlex>
          <MyTradeDetailsFlex>
            <span className="title">Take Profit</span>
            <span className="value">
              $
              {/* {FormatWithSubscriptZeros({
                value: trader.takeProfit
              })} */}
              <FormatWithSubscriptZeros value={trader.takeProfit} />
            </span>
          </MyTradeDetailsFlex>
          <MyTradeDetailsFlex>
            <span className="title">Stop Loss</span>
            <span className="value">
              $
              {/* {FormatWithSubscriptZeros({
                value: trader.stopLoss
              })} */}
              <FormatWithSubscriptZeros value={trader.stopLoss} />
            </span>
          </MyTradeDetailsFlex>
        </MyTradeDetailsContainer>
        {showModal && (
          <MyTradesModal
            onClose={handlesCloseModal}
            imageUrl={trader.copyTrades[0]?.image}
          />
        )}
      </MyTradeDetailsFlexColumn>
    </Layout>
  );
};

export default MyTradeDetails;
