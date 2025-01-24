import Layout from "@/components/Layout";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";

const CopyTradereceipt = () => {
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showRedButton, setShowRedButton] = useState(false);

  const router = useRouter();
  const { user } = useAuth();

  const { selectLock, amount, selectLeverage } = router.query;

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
  }, [timeRemaining, lockPeriodInSeconds, showRedButton]);

  return (
    <Layout>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          top: "70px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <ItemsFlex style={{ padding: "24px 16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <img
                src="/Avatar2.svg"
                alt="copytrade-receipt"
                style={{ width: "44px", height: "44px", left: "-1px" }}
              />
              <ItemsColumn style={{ gap: "5px" }}>
                <span
                  style={{
                    fontFamily: "Inter",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                  }}
                >
                  {user?.firstName} {user?.lastName}
                </span>
                <span
                  style={{
                    fontFamily: "DM Sans",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "#FFFFFF",
                    textAlign: "start",
                  }}
                >
                  {user?.username}
                </span>
              </ItemsColumn>
            </div>
            <ItemsColumn
              style={{
                alignItems: "flex-end",
                gap: "5px",
              }}
            >
              <span
                style={{
                  fontFamily: "Inter",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  lineHeight: "20.8px",
                }}
              >
                10%
              </span>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#FFFFFF",
                }}
              >
                Profit sharing
              </span>
            </ItemsColumn>
          </ItemsFlex>
          <ValuesContainer>
            <ItemsColumn>
              <span className="value">{amount} USD</span>
              <span className="label">Amount utilized</span>
            </ItemsColumn>
            <ItemsColumn
              style={{
                alignItems: "flex-end",
              }}
            >
              <span className="amount">1</span>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#FFFFFF",
                }}
              >
                Active pools
              </span>
            </ItemsColumn>
          </ValuesContainer>
          <ValuesContainer>
            <ItemsColumn>
              <span className="value">{selectLock}</span>
              <span className="label">Lock days</span>
            </ItemsColumn>
            <ItemsColumn
              style={{
                alignItems: "flex-end",
              }}
            >
              <span className="value">{selectLeverage}x</span>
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
