import React, { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import toast from "react-hot-toast";
import { SWAP_TRANSACTION_HISTORY } from "@/queries/crypto-history";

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

  const { loading, error, data } = useQuery(SWAP_TRANSACTION_HISTORY, {
    variables: {
      where: {
        type: "Exchange"
      }
    },
    fetchPolicy: "network-only",
    pollInterval: 10000
  });

  useEffect(() => {
    if (data?.cryptoTransactions) {
      const newTokenPairMap: Record<string, string> = {};
      const transactions = [...data.cryptoTransactions].sort((a, b) => 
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
  }, [data]);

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
    return numAmount.toFixed(2);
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
    const fromValue = formatUSDValue(transaction.value);

   
    const exchangeRate = 0.97; // TODO: Fetch exchange rate from API
    const toAmount = (parseFloat(transaction.value) * exchangeRate).toFixed(2);
    const toValue = formatUSDValue(String(parseFloat(transaction.value) * exchangeRate));

    return {
      fromAmount,
      fromToken,
      fromValue,
      toAmount,
      toToken,
      toValue,
      timestamp: transaction.timeStamp
    };
  };

  if (loading) {
    return (
      <Container>
        <LoaderWrapper>
          Loading transactions...
        </LoaderWrapper>
      </Container>
    );
  }

  if (error) {
    toast.error("Failed to load transaction history");
    console.error("Transaction history error:", error);
    return null;
  }

  const transactions: Transaction[] = data?.cryptoTransactions || [];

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
            toValue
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
            </SwapItem>
          );
        })}
      </SwapList>
    </Container>
  );
};

export default SwapHistory;