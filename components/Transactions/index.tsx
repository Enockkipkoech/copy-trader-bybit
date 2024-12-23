// components/Transactions/index.tsx
import React from "react";
import { HiArrowUpRight, HiArrowDownRight } from "react-icons/hi2";
import * as S from "./styles";
import { useQuery } from "@apollo/client";
import { CRYPTO_TRANSACTIONS_QUERY } from "@/queries/crypto-txns";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { formattedDateTime } from "@/utils/formatTimeStamp";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { Fade, Zoom, Reveal } from "react-awesome-reveal";

interface Transaction {
  id: string;
  type: string;
  createdAt: string;
  value: string;
}

const Transactions = () => {
  const { data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);

  const userId = currentUserData?.currentUser?.id || null;

  const { data: transactionsData, refetch: refetchTransactions } = useQuery(
    CRYPTO_TRANSACTIONS_QUERY,
    {
      variables: {
        where: {
          userId: userId || null,
        },
      },
    }
  );
  const transactions = transactionsData?.cryptoTransactions || [];

  //refetchTransactions every 60 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      refetchTransactions();
    }, 60000);
    return () => clearInterval(interval);
  }, [refetchTransactions]);

  return (
    <S.TransactionsContainer>
      <S.Title>Transactions </S.Title>
      <S.TransactionsList>
        {transactions.length >= 0 ? (
          <Fade cascade duration={3} style={{ zIndex: 1 }} >
            {transactions.map((transaction: Transaction, index: number) => (
              <S.TransactionItem key={index}>
                <S.LeftSection>
                  <S.IconWrapper isPositive={transaction.type === "Deposit"}>
                    {transaction.type === "Deposit" ? (
                      <HiArrowDownRight size={20} strokeWidth={2} />
                    ) : (
                      <HiArrowUpRight size={20} strokeWidth={2} />
                    )}
                  </S.IconWrapper>
                  <S.TransactionInfo>
                    <S.TransactionType>{transaction.type}</S.TransactionType>
                    <S.TransactionDate>
                      {formattedDateTime(transaction.createdAt, "24-hour")}
                    </S.TransactionDate>
                  </S.TransactionInfo>
                </S.LeftSection>
                <S.RightSection>
                  <S.CryptoAmount isPositive={transaction.type === "Deposit"}>
                    {transaction.type === "Deposit" ? "+$" : "-$"}
                    {FormatWithSubscriptZeros({
                      value: parseFloat(transaction.value),
                    })}
                  </S.CryptoAmount>
                  {/* <S.FiatAmount>{transaction.fiatAmount}</S.FiatAmount> */}
                </S.RightSection>
              </S.TransactionItem>
            ))}
          </Fade>
        ) : (
          <S.TransactionItem>
            <S.LeftSection>
              <S.TransactionInfo>
                <S.TransactionType>No transactions yet</S.TransactionType>
              </S.TransactionInfo>
            </S.LeftSection>
          </S.TransactionItem>
        )}
      </S.TransactionsList>
    </S.TransactionsContainer>
  );
};

export default Transactions;
