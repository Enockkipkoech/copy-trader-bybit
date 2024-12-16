import React from "react";
import {
  MyTradeContainer,
  TokenIcon
} from "../common/MyTradesContainer/styles";

const History = () => {
  return (
    <MyTradeContainer>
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
          <span className="token">BTCUSD</span>
        </div>

        <div
          style={{
            display: "flex",
            gap: "17px",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <span className="amount">5.0 USDT</span>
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
            <span className="amount">X 3</span>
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
            width: "47px",
            height: "23px",
            background: "#00D25B26",
            padding: "5px 12px",
            borderRadius: "6px",
            color: "#00D25B",
            fontWeight: 500,
            fontSize: "11px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer"
          }}
        >
          Buy
        </div>
        <div
          style={{
            gap: "3px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end"
          }}
        >
          <span className="amount-change">-$5.288</span>
          <span className="percentage-change">+9.34%</span>
        </div>
      </div>
    </MyTradeContainer>
  );
};

export default History;
