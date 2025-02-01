import React, { useEffect } from "react";
import { HiArrowUpRight, HiArrowDownRight } from "react-icons/hi2";
import * as S from "./styles";
import { useQuery } from "@apollo/client";
import { CRYPTO_TRANSACTIONS_QUERY } from "@/queries/crypto-txns";
import { formattedDateTime } from "@/utils/formatTimeStamp";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { Fade } from "react-awesome-reveal";
// import { MdErrorOutline } from "react-icons/md";
import { ITransaction } from "@/types/transactions";
import WalletLoadersAssetsAndTx from "../SkeletonLoader/walletLoadersAssetsAndTx";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import NoDataFound from "../NoDataFound";
import { OutlineButton } from "../common/common-styles";
import { Iwallet } from "@/types/wallet";
import { GoArrowUpRight, GoArrowDownLeft } from "react-icons/go";

const Transactions = ({ assets }: { assets: Iwallet[] }) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { isAuthenticated, user } = useAuth();
  const userId = user?.id || null;

  const [initialDisplayOfTxNumber, setInitialDisplayOfTxNumber] =
    React.useState(10);

  //handle increment view more transactions
  const handleViewMoreTransactions = () => {
    setInitialDisplayOfTxNumber((prev) => prev + 10);
  };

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

  //refetchTransactions every 60 seconds
  useEffect(() => {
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
          <Fade cascade duration={5} style={{ zIndex: 1 }}>
            {groupTransactionsByDate(transactions)
              .slice(0, initialDisplayOfTxNumber)
              .map((transaction, index: number) => (
                <S.TransactionsByDateWrapper key={index} index={index}>
                  <header>
                    {transaction.date === formattedDateTime(Date.now(), "date")
                      ? "Today"
                      : transaction.date ===
                        formattedDateTime(Date.now() - 86400000, "date")
                      ? "Yesterday"
                      : transaction.date}
                  </header>
                  {transaction.transactions.map(
                    (transaction: ITransaction, index: number) => {
                      const assetUsdPrice = assets.find(
                        (asset) => asset.symbol === transaction.tokenSymbol
                      )?.info.price;

                      console.log("assetUsdPrice", transaction);

                      return (
                        <S.TransactionItem key={index}>
                          <S.LeftSection>
                            <S.IconWrapper
                              $isPositive={transaction.type === "Deposit"}
                            >
                              {transaction.type === "Deposit" ? (
                                <HiArrowDownRight
                                  strokeWidth={2}
                                  style={{
                                    color: "#02C173",
                                    fontSize: "18px",
                                  }}
                                />
                              ) : (
                                <HiArrowUpRight
                                  strokeWidth={2}
                                  style={{
                                    color: "#F83F5B",
                                    fontSize: "18px",
                                  }}
                                />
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
                            {assetUsdPrice && (
                              <S.FiatAmount>
                                &asymp;&nbsp;
                                {
                                  <FormatWithSubscriptZeros
                                    value={
                                      parseFloat(transaction.value) /
                                      assetUsdPrice
                                    }
                                  />
                                }
                                &nbsp;USD
                              </S.FiatAmount>
                            )}
                          </S.RightSection>
                        </S.TransactionItem>
                      );
                    }
                  )}
                </S.TransactionsByDateWrapper>
              ))}
            <OutlineButton
              onClick={handleViewMoreTransactions}
              $sx={{
                display:
                  groupTransactionsByDate(transactions).length <=
                  initialDisplayOfTxNumber
                    ? "none"
                    : "block",

                width: "100%",
                fontWeight: 400,
                color: "#fff",
                border: "1px solid #ffffff99",
                hoverColor: "#ffffff99",
                backgroundColor: "#222E34",
              }}
            >
              View more transactions
            </OutlineButton>
          </Fade>
        ) : (
          <NoDataFound
            style={{
              minHeight: "200px",
            }}
            lottieSrc="https://lottie.host/81ca1434-961a-494c-9203-78c363f3322f/emKvLB5yx5.lottie"
            description="No transactions available"
          />
        )}
      </S.TransactionsList>
    </S.TransactionsContainer>
  );
};

export default Transactions;
