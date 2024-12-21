import Layout from "@/components/Layout";

import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import styled from "styled-components";

// type CryptoWalletItem = {
//   address: string;
//   symbol: string;
//   decimals: number;
//   balance: string;
//   amountInUsd: string;
//   info: {
//     name: string;
//     symbol: string;
//     circulating_supply: number;
//     total_supply: number;
//     max_supply: number;
//     cmc_rank: number;
//     price: number;
//     volume_24h: number;
//     market_cap: number;
//     percent_change_1h: number;
//     percent_change_24h: number;
//     percent_change_7d: number;
//     percent_change_30d: number;
//   };
// };

// type CryptoWalletQueryData = {
//   myCryptoWallet: CryptoWalletItem[];
// };

const CopyTradereceipt = () => {
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showRedButton, setShowRedButton] = useState(false);

  const router = useRouter();
  const { selectLock } = router.query;

  // const { data: wallet } = useQuery<CryptoWalletQueryData>(CRYPTO_WALLET);

  const lockPeriodInDays =
    typeof selectLock === "string" ? parseInt(selectLock) : 0;
  const lockPeriodInSeconds = lockPeriodInDays * 24 * 60 * 60;

  useEffect(() => {
    const storedTimeRemaining = localStorage.getItem("countdownTime");

    if (storedTimeRemaining) {
      setTimeRemaining(parseInt(storedTimeRemaining, 10));
    } else {
      setTimeRemaining(lockPeriodInSeconds);
      localStorage.setItem("countdownTime", lockPeriodInSeconds.toString());
    }

    if (timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prevTime) => {
          if (prevTime <= 0) {
            clearInterval(timer);
            setShowRedButton(showRedButton);
            localStorage.removeItem("countdownTime");
            return 0;
          }
          const newTime = prevTime - 1;
          localStorage.setItem("countdownTime", newTime.toString());
          return newTime;
        });
      }, 1000);

      return () => clearInterval(timer);
    } else {
      setShowRedButton(false);
    }
  }, [timeRemaining, lockPeriodInSeconds]);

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
