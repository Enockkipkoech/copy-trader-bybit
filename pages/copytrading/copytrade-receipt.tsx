import Layout from "@/components/Layout";
import React from "react";
import styled from "styled-components";

const CopyTradereceipt = () => {
  return (
    <Layout>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          top: "70px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            flexDirection: "column",
            gap: "1rem"
          }}
        >
          <ItemsFlex style={{ padding: "24px 16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}
            >
              <img
                src="/avatar.png"
                alt="copytrade-receipt"
                style={{ width: "44px", height: "44px", left: "-1px" }}
              />
              <ItemsColumn style={{ gap: "5px" }}>
                <span
                  style={{
                    fontFamily: "Inter",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#FFFFFF"
                  }}
                >
                  James Juma
                </span>
                <span
                  style={{
                    fontFamily: "DM Sans",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "#FFFFFF",
                    textAlign: "start"
                  }}
                >
                  @degen1
                </span>
              </ItemsColumn>
            </div>
            <ItemsColumn
              style={{
                alignItems: "flex-end",
                gap: "5px"
              }}
            >
              <span
                style={{
                  fontFamily: "Inter",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  lineHeight: "20.8px"
                }}
              >
                10%
              </span>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#FFFFFF"
                }}
              >
                Profit sharing
              </span>
            </ItemsColumn>
          </ItemsFlex>
          <ValuesContainer>
            <ItemsColumn>
              <span className="value">$300.00</span>
              <span className="label">Amount utilized</span>
            </ItemsColumn>
            <ItemsColumn
              style={{
                alignItems: "flex-end"
              }}
            >
              <span className="increment">+$20.45</span>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#FFFFFF"
                }}
              >
                Unrealized Profit/Loss
              </span>
            </ItemsColumn>
          </ValuesContainer>
          <ValuesContainer>
            <ItemsColumn>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}
              >
                <img
                  src="/btc.png"
                  alt="copytrade-receipt"
                  style={{ width: "22px", height: "22px", left: "-1px" }}
                />
                <ItemsColumn style={{ gap: "5px" }}>
                  <span className="value">BTC</span>
                </ItemsColumn>
              </div>
              <span className="label">Asset</span>
            </ItemsColumn>
            <ItemsColumn
              style={{
                alignItems: "flex-end"
              }}
            >
              <span className="amount">1</span>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#FFFFFF"
                }}
              >
                Active pools
              </span>
            </ItemsColumn>
          </ValuesContainer>
          <ValuesContainer>
            <ItemsColumn>
              <span className="value">14</span>
              <span className="label">Lock days</span>
            </ItemsColumn>
            <ItemsColumn
              style={{
                alignItems: "flex-end"
              }}
            >
              <span className="value">3x</span>
              <span className="label">Leverage</span>
            </ItemsColumn>
          </ValuesContainer>
        </div>
      </div>
    </Layout>
  );
};

export default CopyTradereceipt;

const ItemsFlex = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const ItemsColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ValuesContainer = styled.div`
  width: 100%;
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #222e34;
  padding: 24px 16px;
  border-radius: 10px;

  .value {
    font-family: Inter;
    font-size: 16px;
    font-weight: 600;
    line-height: 20.8px;
    color: #ffffff;
  }
  .label {
    font-family: DM Sans;
    font-size: 11px;
    font-weight: 400;
    line-height: 15px;
    color: #ffffff;
  }
  .increment {
    font-family: Inter;
    font-size: 16px;
    font-weight: 600;
    line-height: 20.8px;
    color: #02c173;
  }
`;
