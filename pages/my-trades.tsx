import React, { useState } from "react";
import { HomeContainer, HomeWrapper } from "../components/HomePage/styles";
import { MyTradesContainer } from "../components/MyTrades/styles";
import History from "../components/MyTrades/History";
import OngoingTrades from "../components/MyTrades/OngoingTrades";
import ClosedTrades from "../components/MyTrades/ClosedTrades";
import Layout from "../components/Layout";
import { PageContainer } from "../components/Wallet/styles";

const MyTrades = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  // Handles tab selection
  const handleTabChange = (tabIndex: any) => {
    setSelectedTab(tabIndex);
  };

  return (
    <Layout>
      <PageContainer>
        <HomeContainer>
          <HomeWrapper
            style={{
              width: "100%",
              alignItems: "left"
            }}
          >
            <h1>My Trades</h1>
            <div>
              <div
                style={{
                  paddingBottom: "11px",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "left",
                  justifyContent: "left",
                  width: "100%"
                }}
              >
                {/* tabs */}
                <div
                  onClick={() => handleTabChange(0)}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    backgroundColor: selectedTab === 0 ? "#303F47" : "#222D33",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    cursor: "pointer",
                    alignItems: "center",
                    gap: "5px"
                  }}
                >
                  <span
                    style={{
                      color: selectedTab === 0 ? "#ffffff" : "#fff",
                      fontWeight: 400,
                      fontSize: "12px"
                    }}
                  >
                    History
                  </span>
                </div>
                <div
                  onClick={() => handleTabChange(1)}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    backgroundColor: selectedTab === 1 ? "#303F47" : "#222D33",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    cursor: "pointer",
                    alignItems: "center",
                    gap: "5px"
                  }}
                >
                  <span
                    style={{
                      color: selectedTab === 1 ? "#ffffff" : "#fff",
                      fontWeight: 400,
                      fontSize: "12px"
                    }}
                  >
                    Ongoing
                  </span>
                </div>
                <div
                  onClick={() => handleTabChange(2)}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    backgroundColor: selectedTab === 2 ? "#303F47" : "#222D33",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    cursor: "pointer",
                    alignItems: "center",
                    gap: "5px"
                  }}
                >
                  <span
                    style={{
                      color: selectedTab === 2 ? "#ffffff" : "#fff",
                      fontWeight: 400,
                      fontSize: "12px"
                    }}
                  >
                    Closed
                  </span>
                </div>
              </div>
              <div
                style={{
                  minWidth: "330px",
                  marginTop: "1rem"
                }}
              >
                {selectedTab === 0 && <History />}
                {selectedTab === 1 && <OngoingTrades />}
                {selectedTab === 2 && <ClosedTrades />}
              </div>
            </div>
          </HomeWrapper>
        </HomeContainer>
      </PageContainer>
    </Layout>
  );
};

export default MyTrades;
