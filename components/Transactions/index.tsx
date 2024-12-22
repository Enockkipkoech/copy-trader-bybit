// components/Transactions/index.tsx
import React from "react";
import { HiArrowUpRight, HiArrowDownRight } from "react-icons/hi2";
import * as S from "./styles";

interface Transaction {
  id: string;
  type: string;
  date: string;
  amount: string;
  fiatAmount: string;
  isPositive: boolean;
}

const transactions: Transaction[] = [
  {
    id: "1",
    type: "Received",
    date: "Sept 13, 2024",
    amount: "+0.25BNB",
    fiatAmount: "$121.22",
    isPositive: true,
  },
  {
    id: "2",
    type: "Sent",
    date: "Oct 1, 2024",
    amount: "-0.03BNB",
    fiatAmount: "$121.22",
    isPositive: false,
  },
  {
    id: "3",
    type: "Received",
    date: "Oct 24, 2024",
    amount: "+0.04BNB",
    fiatAmount: "$121.22",
    isPositive: true,
  },
];

const Transactions = () => {
  return (
    <S.TransactionsContainer>
      <S.Title>Transactions</S.Title>
      <S.TransactionsList>
        {transactions.map((transaction, index) => (
          <S.TransactionItem key={index}>
            <S.LeftSection>
              <S.IconWrapper isPositive={transaction.isPositive}>
                {transaction.isPositive ? (
                  <HiArrowDownRight size={20} strokeWidth={2} />
                ) : (
                  <HiArrowUpRight size={20} strokeWidth={2} />
                )}
              </S.IconWrapper>
              <S.TransactionInfo>
                <S.TransactionType>{transaction.type}</S.TransactionType>
                <S.TransactionDate>{transaction.date}</S.TransactionDate>
              </S.TransactionInfo>
            </S.LeftSection>
            <S.RightSection>
              <S.CryptoAmount isPositive={transaction.isPositive}>
                {transaction.amount}
              </S.CryptoAmount>
              <S.FiatAmount>{transaction.fiatAmount}</S.FiatAmount>
            </S.RightSection>
          </S.TransactionItem>
        ))}
      </S.TransactionsList>
    </S.TransactionsContainer>
  );
};

export default Transactions;
