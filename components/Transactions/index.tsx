import React from "react";
import { HiArrowUpRight, HiArrowDownRight } from "react-icons/hi2";
import * as S from "./styles";
import { useQuery } from "@apollo/client";
import { CRYPTO_TRANSACTIONS_QUERY } from "@/queries/crypto-txns";
import { formattedDateTime } from "@/utils/formatTimeStamp";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { Fade } from "react-awesome-reveal";
import { MdErrorOutline } from "react-icons/md";
import { ITransaction } from "@/types/transactions";
import WalletLoadersAssetsAndTx from "../SkeletonLoader/walletLoadersAssetsAndTx";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";

const Transactions = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { isAuthenticated, user } = useAuth();

  const userId = user?.id || null;

  const {
    data: transactionsData,
    refetch: refetchTransactions,
    loading: isLoadingTx,
  } = useQuery(CRYPTO_TRANSACTIONS_QUERY, {
    variables: {
      where: {
        userId: userId,
      },
    },
  });

  const transactions = transactionsData?.cryptoTransactions || [];

  const groupTransactionsByDate = (transactions: ITransaction[]) => {
    // Group transactions by date
    const grouped = transactions.reduce<Record<string, ITransaction[]>>(
      (groups, transaction) => {
        const date = formattedDateTime(transaction.createdAt, "date");
        if (!groups[date]) {
          groups[date] = [];
        }
        groups[date].push(transaction);
        return groups;
      },
      {} as Record<string, ITransaction[]>
    );

    // Convert the grouped result into an array of objects
    return Object.entries(grouped).map(([date, transactions]) => ({
      date,
      transactions,
    }));
  };

  console.log("transactions", groupTransactionsByDate(transactions));

  //refetchTransactions every 60 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      refetchTransactions();
    }, 60000);
    return () => clearInterval(interval);
  }, [refetchTransactions]);

  if (isLoadingTx) {
    return <WalletLoadersAssetsAndTx />;
  }

  return (
    <S.TransactionsContainer>
      <S.TransactionsList>
        {transactions.length > 0 ? (
          <Fade cascade duration={3} style={{ zIndex: 1 }}>
            {groupTransactionsByDate(transactions).map(
              (transaction, index: number) => (
                <S.TransactionsByDateWrapper key={index} index={index}>
                  <header>
                    {transaction.date === formattedDateTime(Date.now(), "date")
                      ? "Today"
                      : transaction.date}
                  </header>
                  {transaction.transactions.map(
                    (transaction: ITransaction, index: number) => (
                      <S.TransactionItem key={index}>
                        <S.LeftSection>
                          <S.IconWrapper
                            $isPositive={transaction.type === "Deposit"}
                          >
                            {transaction.type === "Deposit" ? (
                              <HiArrowDownRight size={20} strokeWidth={2} />
                            ) : (
                              <HiArrowUpRight size={20} strokeWidth={2} />
                            )}
                          </S.IconWrapper>
                          <S.TransactionInfo>
                            <S.TransactionType>
                              {transaction.type}
                            </S.TransactionType>
                          </S.TransactionInfo>
                        </S.LeftSection>
                        <S.RightSection>
                          <S.CryptoAmount
                            $isPositive={transaction.type === "Deposit"}
                          >
                            {transaction.type === "Deposit" ? "+" : "-"}
                            <FormatWithSubscriptZeros
                              value={parseFloat(transaction.value)}
                            />
                            &nbsp;{transaction.tokenSymbol}
                          </S.CryptoAmount>
                          {/* <S.FiatAmount>{transaction.value}&nbsp;USD</S.FiatAmount> */}
                        </S.RightSection>
                      </S.TransactionItem>
                    )
                  )}
                </S.TransactionsByDateWrapper>
              )
            )}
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
