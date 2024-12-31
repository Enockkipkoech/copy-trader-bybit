import React, { useState } from "react";
import ClosedTrades from "@/components/MyTrades/ClosedTrades";
import Layout from "@/components/Layout";
import OngoingTrades from "@/components/MyTrades/OngoingTrades";
import { useTheme } from "styled-components";
import { HomeContainer } from "@/components/copytrading/styles";

const MyTrades = () => {
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);

  // Handles tab selection
  const handleTabChange = (tabIndex: number) => setSelectedTab(tabIndex);

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    position: "sticky",
    top: "-20px",
    gap: "10px",
    backgroundColor: theme.colors.background,
    zIndex: 2,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "20px",
    fontWeight: 700,
    color: "#fff",
    textAlign: "left",
    width: "100%",
  };

  const tabsContainerStyle: React.CSSProperties = {
    paddingBottom: "11px",
    display: "flex",
    gap: "1rem",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    width: "100%",
  };

  const tabStyle = (isActive: boolean): React.CSSProperties => ({
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: isActive ? "#303F47" : "#222D33",
    borderRadius: "6px",
    padding: "5px 10px",
    cursor: "pointer",
    gap: "5px",
  });

  const tabTextStyle = (isActive: boolean): React.CSSProperties => ({
    color: isActive ? "#ffffff" : "#fff",
    fontWeight: 400,
    fontSize: "12px",
  });

  return (
    <Layout>
      <HomeContainer>
        <div style={containerStyle}>
          <div style={titleStyle}>My trades</div>
          <div style={tabsContainerStyle}>
            {/* Tabs */}
            {["Ongoing", "Closed"].map((tab, index) => (
              <div
                key={index}
                onClick={() => handleTabChange(index)}
                style={tabStyle(selectedTab === index)}
              >
                <span style={tabTextStyle(selectedTab === index)}>{tab}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {selectedTab === 0 && <OngoingTrades />}
        {selectedTab === 1 && <ClosedTrades />}
      </HomeContainer>
    </Layout>
  );
};

export default MyTrades;
