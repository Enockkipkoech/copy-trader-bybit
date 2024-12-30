import React from "react";
import {  AmountLabel, AmountSection, AmountText, CheckIcon, Container, ProgressContainer, Step, StepDot, StepText, Title, TransactionInfo, VerticalLine } from "./styles";

const Complete: React.FC = () => {
    return(
      
            <Container>
                 <Title>Withdraw USDT</Title>
                 <AmountSection>
        <AmountText>-40.00 USDT</AmountText>
        <AmountLabel>Amount</AmountLabel>
      </AmountSection>

      <ProgressContainer>
        <VerticalLine />
        <Step>
          <StepDot status="completed">
            <CheckIcon />
          </StepDot>
          <StepText status="completed">Processing</StepText>
        </Step>
        <Step>
          <StepDot status="current" />
          <StepText status="current">Pending</StepText>
        </Step>
        <Step>
          <StepDot status="pending" />
          <StepText status="pending">Complete</StepText>
        </Step>
      </ProgressContainer>

      <TransactionInfo>
        <span>Transaction ID</span>
        <span>#23272</span>
      </TransactionInfo>
            </Container>
    );
};
export default Complete;