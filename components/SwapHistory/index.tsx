import React, { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import toast from "react-hot-toast";
import { SWAP_TRANSACTION_HISTORY } from "@/queries/crypto-history";
import { CRYPTO_WALLET } from "@/queries/explore";

import {
  Amount,
  Container,
  Header,
  Label,
  SwapContent,
  SwapItem,
  SwapList,
  SwapSection,
  Title,
  Value,
  LoaderWrapper,
} from "./style";

interface Transaction {
  id: string;
  hash: string;
  from: string;
  to: string;
  value: string;
  tokenSymbol: string;
  type: string;
  status: string;
  fee: string;
  timeStamp: string;
  methodId: string;
}

const SwapHistory = () => {
  const [tokenPairMap, setTokenPairMap] = useState<Record<string, string>>({});
  const [tokenPrices, setTokenPrices] = useState<Record<string, number>>({});

  const { loading: historyLoading, error: historyError, data: historyData } = useQuery(SWAP_TRANSACTION_HISTORY, {
    variables: {
      where: {
        type: "Exchange"
      }
    },
    fetchPolicy: "network-only",
    pollInterval: 10000
  });

  const { loading: walletLoading, error: walletError, data: walletData } = useQuery(CRYPTO_WALLET, {
    fetchPolicy: "network-only",
    onError: (error) => {
      console.error("Wallet fetch error:", error);
      toast.error("Failed to fetch wallet data");
    },
  });

  useEffect(() => {
    if (walletData?.myCryptoWallet) {
      const prices: Record<string, number> = {};
      walletData.myCryptoWallet.forEach((token: { symbol: string; info?: { price?: number } }) => {
        if (token.info?.price) {
          prices[token.symbol] = token.info.price;
        }
      });
      setTokenPrices(prices);
    }
  }, [walletData]);

  useEffect(() => {
    if (historyData?.cryptoTransactions) {
      const newTokenPairMap: Record<string, string> = {};
      const transactions = [...historyData.cryptoTransactions].sort((a, b) => 
        new Date(a.timeStamp).getTime() - new Date(b.timeStamp).getTime()
      );

      transactions.forEach((tx, index) => {
        const prevTx = transactions[index - 1];
        if (prevTx && prevTx.hash !== tx.hash) {
          newTokenPairMap[tx.tokenSymbol] = prevTx.tokenSymbol;
          newTokenPairMap[prevTx.tokenSymbol] = tx.tokenSymbol;
        }
      });

      setTokenPairMap(newTokenPairMap);
    }
  }, [historyData]);

  const getExchangeRate = (fromSymbol: string, toSymbol: string): number => {
    const fromPrice = tokenPrices[fromSymbol] || 0;
    const toPrice = tokenPrices[toSymbol] || 0;
    return fromPrice && toPrice ? fromPrice / toPrice : 0;
  };

  const formatUSDValue = (value: string): string => {
    const numValue = parseFloat(value);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(numValue);
  };

  const formatCryptoAmount = (amount: string): string => {
    const numAmount = parseFloat(amount);
    return numAmount.toFixed(3);
  };

  const getSwapPair = (transaction: Transaction) => {
    const { tokenSymbol, methodId } = transaction;
    const pairedToken = tokenPairMap[tokenSymbol];
    const isTokenIn = methodId?.toLowerCase().includes('in') || false;
    
    return {
      fromToken: isTokenIn ? tokenSymbol : pairedToken || tokenSymbol,
      toToken: isTokenIn ? pairedToken || tokenSymbol : tokenSymbol
    };
  };

  const processTransaction = (transaction: Transaction) => {
    const { fromToken, toToken } = getSwapPair(transaction);
    const fromAmount = formatCryptoAmount(transaction.value);
    
    const fromTokenPrice = tokenPrices[fromToken] || 0;
    const fromValueInUSD = parseFloat(transaction.value) * fromTokenPrice;
    const fromValue = formatUSDValue(String(fromValueInUSD));

    const exchangeRate = getExchangeRate(fromToken, toToken);
    const toAmount = (parseFloat(transaction.value) * exchangeRate).toFixed(3);
    
    const toTokenPrice = tokenPrices[toToken] || 0;
    const toValueInUSD = parseFloat(toAmount) * toTokenPrice;
    const toValue = formatUSDValue(String(toValueInUSD));

    const date = new Date(transaction.timeStamp);
    const formattedTime = date.toLocaleString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    });

    return {
      fromAmount,
      fromToken,
      fromValue,
      toAmount,
      toToken,
      toValue,
      timestamp: transaction.timeStamp,
      exchangeRate,
      formattedTime
    };
  };

  if (historyLoading || walletLoading) {
    return (
      <Container>
        <LoaderWrapper>
          Loading transactions...
        </LoaderWrapper>
      </Container>
    );
  }

  if (historyError || walletError) {
    toast.error("Failed to load transaction history");
    console.error("Transaction history error:", historyError || walletError);
    return null;
  }

  const transactions: Transaction[] = historyData?.cryptoTransactions || [];

  return (
    <Container>
      <Header>
        <Title>History</Title>
      </Header>

      <SwapList>
        {transactions.map((transaction: Transaction) => {
          const {
            fromAmount,
            fromToken,
            fromValue,
            toAmount,
            toToken,
            toValue,
            formattedTime
          } = processTransaction(transaction);

          return (
            <SwapItem key={transaction.id}>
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
                      {fromAmount} {fromToken}
                    </Amount>
                    <Value>{fromValue}</Value>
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
                      {toAmount} {toToken}
                    </Amount>
                    <Value>{toValue}</Value>
                  </div>
                </SwapSection>
              </SwapContent>
              <div style={{ fontSize: "12px", color: "#666", marginTop: "8px", fontStyle: "italic" }}>
                {formattedTime}
              </div>
            </SwapItem>
          );
        })}
      </SwapList>
    </Container>
  );
};

export default SwapHistory;