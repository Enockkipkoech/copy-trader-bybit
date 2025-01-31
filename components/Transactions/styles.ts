// components/Transactions/styles.ts
import styled from "styled-components";

export const TransactionsContainer = styled.div``;

export const Title = styled.h2`
  position: sticky;
  top: 108px;
  display: flex;
  align-items: center;
  width: 100%;
  height: 50px;
  background: ${(props) => props.theme.colors.background};
  color: #ffffff;

  font-size: 14px;
  font-weight: 700;
  line-height: 18.2px;
  z-index: 2;
`;

interface TransactionsByDateWrapperProps {
  index: number;
  $isClosedTrades?: boolean;
}

export const TransactionsByDateWrapper = styled.div<TransactionsByDateWrapperProps>`
  display: flex;
  flex-direction: column;
  gap: 10px;

  header {
    display: flex;
    color: #ffffff99;
    font-size: 14px;
    margin-top: ${(props) =>
      props?.index === 0
        ? props.$isClosedTrades
          ? "10px"
          : "0px"
        : props.$isClosedTrades
        ? "25px"
        : "10px"};
  }
`;

export const TransactionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const TransactionItem = styled.div`
  background: #29363d;
  width: 100%;
  border-radius: 10px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  span {
    color: #ffffff;
  }
  svg {
    color: #ffffff;
  }
`;

export const IconWrapper = styled.div<{ $isPositive?: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${(props) =>
    props.$isPositive ? "rgba(0, 210, 91, 0.15)" : "rgba(252, 66, 74, 0.15)"};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props.$isPositive ? "#02C173" : "#FC424A")};
  img {
    width: 35px;
    height: 35px;
    border-radius: 50%;
  }
`;

export const TransactionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const TransactionType = styled.span`
  color: #ffffff;
  font-size: 16px;
  font-weight: 400;

  line-height: 20.8px;
`;

export const TransactionDate = styled.span`
  color: rgba(255, 255, 255, 0.6);

  font-size: 12px;
  font-weight: 400;
  line-height: 15.6px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
`;

export const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
`;

export const CryptoAmount = styled.span<{ $isPositive?: boolean }>`
  color: ${(props) => (props.$isPositive ? "#02C173" : "#FC424A")};

  font-size: 16px;
  font-weight: 400;
  line-height: 20.8px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
`;

export const FiatAmount = styled.span`
  color: rgba(255, 255, 255, 0.5);

  font-size: 12px;
  font-weight: 400;
  line-height: 15.6px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
`;
