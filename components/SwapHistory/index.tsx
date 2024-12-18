import React from "react";
import styled from "styled-components";
import {
  Amount,
  Container,
  Header,
  Label,
  SwapContent,
  SwapItem,
  SwapList,
  SwapSection,
  TabButton,
  TabContainer,
  Title,
  Value,
} from "./style";

const SwapHistory = () => {
  const swapData = [
    {
      from: { amount: "12.34", currency: "BNB", value: "$423.34" },
      to: { amount: "0.03", currency: "ETH", value: "$421.54" },
    },
    {
      from: { amount: "12.34", currency: "BNB", value: "$423.34" },
      to: { amount: "0.03", currency: "ETH", value: "$421.54" },
    },
    {
      from: { amount: "12.34", currency: "BNB", value: "$423.34" },
      to: { amount: "0.03", currency: "ETH", value: "$421.54" },
    },
  ];

  return (
    <Container>
      <Header>
        <Title>History</Title>
        {/* <TabContainer>
          <TabButton>Open Orders</TabButton>
          <TabButton>History</TabButton>
        </TabContainer> */}
      </Header>

      <SwapList>
        {swapData.map((swap, index) => (
          <SwapItem key={index}>
            <SwapContent>
              <SwapSection>
                <Label>From</Label>
                <div
                  style={{
                    display: "flex",
                    marginTop: "10px",
                    flexDirection: "column",
                  }}
                >
                  <Amount>
                    {swap.from.amount} {swap.from.currency}
                  </Amount>
                  <Value>{swap.from.value}</Value>
                </div>
              </SwapSection>

              <SwapSection $isTo>
                <Label>To</Label>
                <div
                  style={{
                    display: "flex",
                    marginTop: "10px",
                    flexDirection: "column",
                  }}
                >
                  <Amount>
                    {swap.to.amount} {swap.to.currency}
                  </Amount>
                  <Value>{swap.to.value}</Value>
                </div>
              </SwapSection>
            </SwapContent>
          </SwapItem>
        ))}
      </SwapList>
    </Container>
  );
};

export default SwapHistory;
