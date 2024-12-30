import React from "react";
import { HiArrowUpRight, HiArrowDownRight } from "react-icons/hi2";
import * as S from "./styles";
import { useQuery } from "@apollo/client";
import { CRYPTO_TRANSACTIONS_QUERY } from "@/queries/crypto-txns";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { formattedDateTime } from "@/utils/formatTimeStamp";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { Fade } from "react-awesome-reveal";
import { MdErrorOutline } from "react-icons/md";
import { ITransaction } from "@/types/transactions";

const Transactions = () => {
  const { data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);

  const userId = currentUserData?.currentUser?.id || null;

  const { data: transactionsData, refetch: refetchTransactions } = useQuery(
    CRYPTO_TRANSACTIONS_QUERY,
    {
      variables: {
        where: {
          userId: userId
        }
      }
    }
  );

  const transactions = transactionsData?.cryptoTransactions || [];
  //filter transactions where from= "0x0000000000000000000000000000000000000000" and status = "Failed" and value=0
  // const transactions = (transactionsData?.cryptoTransactions || []).filter(
  //   (transaction: ITransaction) =>
  //     transaction.status !== "Failed" &&
  //     transaction.from !== "0x0000000000000000000000000000000000000000" &&
  //     !transaction.tokenSymbol?.includes("Rare Address Generator") &&
  //     !transaction.tokenSymbol?.includes("claim") &&
  //     parseFloat(transaction.value) > 1e-12 // Filter out extremely small values
  // );

  //refetchTransactions every 60 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      refetchTransactions();
    }, 60000);
    return () => clearInterval(interval);
  }, [refetchTransactions]);

  return (
    <S.TransactionsContainer>
      <S.TransactionsList>
        {transactions.length > 0 ? (
          <Fade cascade duration={3} style={{ zIndex: 1 }}>
            {transactions.map((transaction: ITransaction, index: number) => (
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
                    {transaction.type === "Deposit" ? "+" : "-"}
                    {/* {FormatWithSubscriptZeros({
                      value: parseFloat(transaction.value)
                    })} */}
                    <FormatWithSubscriptZeros
                      value={parseFloat(transaction.value)}
                    />
                    &nbsp;{transaction.tokenSymbol}
                  </S.CryptoAmount>
                  {/* <S.FiatAmount>{transaction.value}&nbsp;USD</S.FiatAmount> */}
                </S.RightSection>
              </S.TransactionItem>
            ))}
          </Fade>
        ) : (
          <S.TransactionItem>
            <S.LeftSection style={{ gap: "8px" }}>
              <MdErrorOutline size={20} />
              You don&#39;t have any transactions yet.
            </S.LeftSection>
          </S.TransactionItem>
        )}
      </S.TransactionsList>
    </S.TransactionsContainer>
  );
};

export default Transactions;
