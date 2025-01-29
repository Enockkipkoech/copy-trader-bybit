import React, { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import toast from "react-hot-toast";
import { SWAP_TRANSACTION_HISTORY } from "@/queries/crypto-history";
import { CRYPTO_WALLET } from "@/queries/explore";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import {
  Container,
  SwapList,
  SwapItem,
  TokenIcons,
  TokenIcon,
  ContentWrapper,
  SwapInfo,
  SwapTitle,
  SwapSubtitle,
  AmountInfo,
  PositiveAmount,
  NegativeAmount,
  LoaderWrapper,
  Header,
  Title,
  DateHeader,
  DetailContainer,
  BackButton,
  DetailRow,
  DetailLabel,
  DetailValue,
  DetailSection,
  DetailSectionTitle,
  SwapDetailsContainer,
  StatusTag,
  TokenPairHeader,
  ProviderRow,
} from "./style";

const SUPPORTED_TOKENS = {
  USDC: {
    symbol: "USDC",
    name: "USD Coin",
    icon: "/usdc.webp",
  },
  USDT: {
    symbol: "USDT",
    name: "Tether USD",
    icon: "/usdt.svg",
  },
  ETH: {
    symbol: "ETH",
    name: "Ethereum",
    icon: "/eth.svg",
  },
  BNB: {
    symbol: "BNB",
    name: "Binance Coin",
    icon: "/bnb.svg",
  },
  BTC: {
    symbol: "BTC",
    name: "Bitcoin",
    icon: "/btc.png",
  },
  SOL: {
    symbol: "SOL",
    name: "Solana",
    icon: "/sol.svg",
  },
};

interface Transaction {
  userId: string;
  id: string;
  hash: string;
  from: string;
  to: string;
  value: string;
  tokenSymbol: string;
  toSymbol: string; 
  type: string;
  status: string;
  fee: string;
  timeStamp: string;
  methodId: string;
  network?: string;
  provider?: string;
}

const SwapHistory = () => {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [tokenPrices, setTokenPrices] = useState<Record<string, number>>({});

  const { data: currentUserData } = useQuery(GET_CURRENT_USER_QUERY);
  const userId = currentUserData?.currentUser?.id;

  const { loading: historyLoading, error: historyError, data: historyData } = useQuery(SWAP_TRANSACTION_HISTORY, {
    variables: {
      where: {
        type: "Exchange",
        userId: userId,
      }
    },
    fetchPolicy: "network-only",
    pollInterval: 10000,
    skip: !userId,
  });

  const { loading: walletLoading, error: walletError, data: walletData } = useQuery(CRYPTO_WALLET, {
    variables: {
      userId: userId // Add userId variable
    },
    fetchPolicy: "network-only",
    skip: !userId,
    onError: (error) => {
      console.error("Wallet fetch error:", error);
      toast.error("Failed to fetch wallet data");
    },
  });

  useEffect(() => {
    if (walletData?.myCryptoWallet) {
      const prices: Record<string, number> = {};
      walletData.myCryptoWallet.forEach(
        (token: { symbol: string; info?: { price?: number } }) => {
          if (token.info?.price) {
            prices[token.symbol] = token.info.price;
          }
        }
      );
      setTokenPrices(prices);
    }
  }, [walletData]);

  const getSwapPair = (transaction: Transaction) => {
    const { tokenSymbol, toSymbol } = transaction;
    return {
      fromToken: tokenSymbol,
      toToken: toSymbol || tokenSymbol 
    };
  };

  const processTransaction = (transaction: Transaction) => {
    const { fromToken, toToken } = getSwapPair(transaction);
    const fromAmount = formatCryptoAmount(transaction.value);

    const exchangeRate = getExchangeRate(fromToken, toToken);
    const toAmount = (parseFloat(transaction.value) * exchangeRate).toFixed(3);

    return {
      fromAmount,
      fromToken,
      toAmount,
      toToken,
      timestamp: transaction.timeStamp,
      status: transaction.status || "Succeeded",
      fee: transaction.fee || "0.00301",
      network: transaction.network || "BNB",
      provider: "Dollars App",
    };
  };

  const getExchangeRate = (fromSymbol: string, toSymbol: string): number => {
    const fromPrice = tokenPrices[fromSymbol] || 0;
    const toPrice = tokenPrices[toSymbol] || 0;
    return fromPrice && toPrice ? fromPrice / toPrice : 0;
  };

  const formatCryptoAmount = (amount: string): string => {
    const numAmount = parseFloat(amount);
    return numAmount.toFixed(3);
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  const groupTransactionsByDate = (transactions: Transaction[]) => {
    const groups: Record<string, Transaction[]> = {};

    transactions.forEach((transaction) => {
      const date = new Date(transaction.timeStamp);
      const dateKey = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(transaction);
    });

    return groups;
  };

  if ( !userId || historyLoading || walletLoading) {
    return (
      <Container>
        <LoaderWrapper>Loading transactions...</LoaderWrapper>
      </Container>
    );
  }

  if (historyError || walletError) {
    toast.error("Failed to load transaction history");
    return null;
  }

  const transactions = historyData?.cryptoTransactions?.filter(
    (tx: Transaction) => tx.userId === userId
  ) || [];
  const groupedTransactions = groupTransactionsByDate(transactions);

  if (selectedTransaction) {
    const processedTx = processTransaction(selectedTransaction);
    return (
      <DetailContainer>
        <BackButton onClick={() => setSelectedTransaction(null)}>
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </BackButton>

        <TokenPairHeader>
          {processedTx.fromToken} → {processedTx.toToken}
        </TokenPairHeader>

        <DetailSection>
          <DetailRow>
            <DetailLabel>Date</DetailLabel>
            <DetailValue>{formatDate(processedTx.timestamp)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Status</DetailLabel>
            <StatusTag>{processedTx.status}</StatusTag>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Network</DetailLabel>
            <DetailValue>{processedTx.network}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Network Fee</DetailLabel>
            <DetailValue>
              -{processedTx.fee} {processedTx.toToken}
            </DetailValue>
          </DetailRow>
        </DetailSection>

        <DetailSectionTitle>Swap Details</DetailSectionTitle>
        <SwapDetailsContainer>
          <DetailRow>
            <DetailLabel>Provider</DetailLabel>
            <ProviderRow>{processedTx.provider}</ProviderRow>
          </DetailRow>
          <DetailRow>
            <DetailLabel>You Paid</DetailLabel>
            <NegativeAmount>
              -{processedTx.fromAmount} {processedTx.fromToken}
            </NegativeAmount>
          </DetailRow>
          <DetailRow>
            <DetailLabel>You Received</DetailLabel>
            <PositiveAmount>
              +{processedTx.toAmount} {processedTx.toToken}
            </PositiveAmount>
          </DetailRow>
        </SwapDetailsContainer>
      </DetailContainer>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Swap History</Title>
      </Header>

      <SwapList>
        {Object.entries(groupedTransactions).map(([date, dateTransactions]) => (
          <div key={date}>
            <DateHeader>{date}</DateHeader>
            {dateTransactions.map((transaction: Transaction) => {
              const processedTx = processTransaction(transaction);
              const fromTokenData =
                SUPPORTED_TOKENS[
                  processedTx.fromToken as keyof typeof SUPPORTED_TOKENS
                ];
              const toTokenData =
                SUPPORTED_TOKENS[
                  processedTx.toToken as keyof typeof SUPPORTED_TOKENS
                ];

              return (
                <SwapItem
                  key={transaction.id}
                  onClick={() => setSelectedTransaction(transaction)}
                >
                  <TokenIcons>
                    <TokenIcon
                      as="img"
                      src={
                        fromTokenData?.icon || "/tokens/placeholder-token.png"
                      }
                      alt={processedTx.fromToken}
                      $type="from"
                    />
                    <TokenIcon
                      as="img"
                      src={toTokenData?.icon || "/tokens/placeholder-token.png"}
                      alt={processedTx.toToken}
                      $type="to"
                    />
                  </TokenIcons>
                  <ContentWrapper>
                    <SwapInfo>
                      <div>
                        <SwapTitle>Swapped</SwapTitle>
                        <SwapSubtitle>Dollars App</SwapSubtitle>
                      </div>
                      <AmountInfo>
                        <PositiveAmount>
                          +{processedTx.toAmount} {processedTx.toToken}
                        </PositiveAmount>
                        <NegativeAmount>
                          -{processedTx.fromAmount} {processedTx.fromToken}
                        </NegativeAmount>
                      </AmountInfo>
                    </SwapInfo>
                  </ContentWrapper>
                </SwapItem>
              );
            })}
          </div>
        ))}
      </SwapList>
    </Container>
  );
};

export default SwapHistory;
