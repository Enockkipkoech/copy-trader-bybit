import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import { TfiExchangeVertical } from "react-icons/tfi";
import { IoChevronDown } from "react-icons/io5";
import { useMutation, useQuery } from "@apollo/client";
import toast from "react-hot-toast";
import SwapHistory from "../SwapHistory";


import TokenModal from "../Modals/tokenModal";
import {
  SwapContainer,
  SwapWrapper,
  SwapCard,
  TabsContainer,
  TabList,
  Tab,
  // IconsGrid,
  BoxGrid,
  SwapBox,
  SwapBox2,
  SwapGridText,
  SwapText,
  TokenSelect,
  TokenGrid,
  TokenImage,
  TokenSymbol,
  DropdownIcon,
  TokenInfo,
  SwapButton,
  ExchangeRate,
  ConnectButton,
  BalanceText,
  MaxButtonStyled,
  ErrorMessage,
  TokenAmount,
  TokenUsdValue,
} from "./styles";

import { CREATE_SWAP_CRYPTO_TRANSACTION } from "@/queries/swap";
import { CRYPTO_WALLET } from "@/queries/explore";

interface Token {
  symbol: string;
  name: string;
  icon: string;
  balance?: string;
  amountInUsd?: string;
  address: string;
}

interface WalletToken {
  symbol: string;
  balance: string;
  amountInUsd: string;
  info?: {
    price?: number;
    name?: string;
  };
}

interface SwapError extends Error {
  code?: string;
  data?: unknown;
}

interface SwapTransactionResponse {
  hash: string;
  tokenAddress: string | null;
  type: string;
  id: string;
  userId: string;
  blockNumber: string;
  timeStamp: string;
  from: string;
  to: string;
  value: number;
  gas: string;
  gasPrice: string;
  txreceipt_status: string;
  methodId: string | null;
  status: string;
  confirmations: number | null;
  fee: string | null;
  transactionIndex: number | null;
  gasUsed: string | null;
  errorMessage: string | null;
  tokenSymbol: string;
  createdAt: string;
  updatedAt: string;
}

const SUPPORTED_TOKENS: { [key: string]: Token } = {
  USDC: {
    symbol: "USDC",
    name: "USD Coin",
    icon: "/usdc.webp",
    address: "",
  },
  USDT: {
    symbol: "USDT",
    name: "Tether USD",
    icon: "/usdt.svg",
    address: "",
  },
  ETH: {
    symbol: "ETH",
    name: "Ethereum",
    icon: "/eth.svg",
    address: "",
  },
  BNB: {
    symbol: "BNB",
    name: "Binance Coin",
    icon: "/bnb.svg",
    address: "",
  },
  BTC: {
    symbol: "BTC",
    name: "Bitcoin",
    icon: "/btc.png",
    address: "",
  },
};

const SwapComponent = () => {
  const router = useRouter();
  const [fromToken, setFromToken] = useState<Token>(SUPPORTED_TOKENS.USDC);
  const [toToken, setToToken] = useState<Token>(SUPPORTED_TOKENS.USDT);
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFromModalOpen, setIsFromModalOpen] = useState(false);
  const [isToModalOpen, setIsToModalOpen] = useState(false);
  

  const validateAmount = (amount: string, balance: string): string | null => {
    if (!amount || amount === "0") return null;

    const numAmount = parseFloat(amount);
    const numBalance = parseFloat(balance || "0");

    if (isNaN(numAmount)) return "Please enter a valid amount";
    if (numAmount <= 0) return "Amount must be greater than 0";
    if (numAmount > numBalance)
      return `Insufficient ${fromToken.symbol} balance`;

    return null;
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      router.back();
    }
  };

  const { data: walletData, refetch: refetchWallet } = useQuery(CRYPTO_WALLET, {
    fetchPolicy: "network-only",
    onError: (error) => {
      console.error("Wallet fetch error:", error);
      toast.error("Failed to fetch wallet data");
    },
  });

  const [createSwapTransaction] = useMutation<
    { createSwapCryptoTransaction: SwapTransactionResponse },
    { data: { amountIn: string; tokenIn: string; tokenOut: string } }
  >(CREATE_SWAP_CRYPTO_TRANSACTION, {
    onError: (error) => {
      console.error("Swap error:", error);
      setError(error.message || "Transaction failed");
      setIsLoading(false);
      toast.error(error.message || "Transaction failed");
    },
    onCompleted: async (data) => {
      const transaction = data?.createSwapCryptoTransaction;
      if (transaction?.status === "Completed") {
        toast.success(
          `Successfully swapped ${fromAmount} ${fromToken.symbol} to ${toToken.symbol}`
        );
        await refetchWallet();
        resetForm();

        setTimeout(() => {
        }, 1000);
      } else if (transaction?.errorMessage) {
        setError(transaction.errorMessage);
        toast.error(transaction.errorMessage);
      }
      setIsLoading(false);
    },
    refetchQueries: ["CryptoTransactions"],
  });

  const getTokenPrice = (symbol: string): number => {
    const token = walletData?.myCryptoWallet?.find(
      (t: WalletToken) => t.symbol === symbol
    );
    return token?.info?.price || 0;
  };

  const getExchangeRate = (fromSymbol: string, toSymbol: string): number => {
    const fromPrice = getTokenPrice(fromSymbol);
    const toPrice = getTokenPrice(toSymbol);
    return fromPrice && toPrice ? fromPrice / toPrice : 0;
  };

  const availableTokens = useMemo(() => {
    if (!walletData?.myCryptoWallet) return Object.values(SUPPORTED_TOKENS);

    return Object.values(SUPPORTED_TOKENS).map((token) => {
      const walletToken = walletData.myCryptoWallet.find(
        (wt: WalletToken) => wt.symbol === token.symbol
      );
      return {
        ...token,
        balance: walletToken?.balance || "0",
        amountInUsd: walletToken?.amountInUsd || "0",
      };
    });
  }, [walletData]);

  useEffect(() => {
    if (availableTokens.length > 0) {
      const updatedFromToken = availableTokens.find(
        (t) => t.symbol === fromToken.symbol
      );
      const updatedToToken = availableTokens.find(
        (t) => t.symbol === toToken.symbol
      );

      if (updatedFromToken) setFromToken(updatedFromToken);
      if (updatedToToken) setToToken(updatedToToken);
    }
  }, [availableTokens, fromToken.symbol, toToken.symbol]);

  const calculateEstimatedOutput = (amount: string): string => {
    if (!amount || isNaN(parseFloat(amount))) return "";
    const rate = getExchangeRate(fromToken.symbol, toToken.symbol);
    return rate ? (parseFloat(amount) * rate).toFixed(6) : "0";
  };

  const handleFromAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
   
      const availableBalance = parseFloat(fromToken.balance || "0");
      const inputAmount = parseFloat(value);

      
      if (
        value === "" ||
        (inputAmount <= availableBalance && !isNaN(inputAmount))
      ) {
        setFromAmount(value);
        setError(null);

        
        if (value === "") {
          setToAmount("");
        } else {
          const estimatedOutput = calculateEstimatedOutput(value);
          setToAmount(estimatedOutput);
        }
      }

      if (inputAmount > availableBalance && !isNaN(inputAmount)) {
        setError(`Insufficient ${fromToken.symbol} balance`);
      }
    }
  };

  const handleSwapTokens = () => {
    setFromAmount(toAmount);
    setToAmount(fromAmount);
    setFromToken(toToken);
    setToToken(fromToken);
    setError(null);
  };

  const handleMaxClick = () => {
    if (fromToken.balance) {
      const maxAmount = parseFloat(fromToken.balance).toFixed(6);
      setFromAmount(maxAmount);
      setToAmount(calculateEstimatedOutput(maxAmount));
      setError(null);
    }
  };

  const resetForm = () => {
    setFromAmount("");
    setToAmount("");
    setError(null);
  };

  const handleSwap = async () => {
    const validationError = validateAmount(
      fromAmount,
      fromToken.balance || "0"
    );
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await createSwapTransaction({
        variables: {
          data: {
            amountIn: fromAmount,
            tokenIn: fromToken.symbol,
            tokenOut: toToken.symbol,
          },
        },
      });
    } catch (error) {
      const swapError = error as SwapError;
      console.error("Swap execution error:", swapError);
      setError(swapError.message || "Failed to execute swap");
      setIsLoading(false);
      toast.error(swapError.message || "Failed to execute swap");
    }
  };

  const handleFromTokenSelect = (token: Token) => {
    if (token.symbol === toToken.symbol) {
      setToToken(fromToken);
    }
    setFromToken(token);
    setIsFromModalOpen(false);
    setToAmount(calculateEstimatedOutput(fromAmount));
  };

  const handleToTokenSelect = (token: Token) => {
    if (token.symbol === fromToken.symbol) {
      setFromToken(toToken);
    }
    setToToken(token);
    setIsToModalOpen(false);
    setToAmount(calculateEstimatedOutput(fromAmount));
  };

  return (
    <SwapContainer onClick={handleOverlayClick}>
      <SwapWrapper>
        <SwapCard>
          <TabsContainer>
            <TabList>
              <Tab active={true}>Swap</Tab>
            </TabList>
            {/* <IconsGrid>
              <TokenImage
                src="/timer.svg"
                alt="History"
                onClick={() => router.push("/swap-history")}
                style={{ cursor: "pointer" }}
              />
            </IconsGrid> */}
          </TabsContainer>

          <BoxGrid>
            <SwapBox>
              <SwapGridText>
                <SwapText>From</SwapText>
                <BalanceText>
                  Available: {parseFloat(fromToken.balance || "0").toFixed(4)}{" "}
                  {fromToken.symbol}
                  <MaxButtonStyled onClick={handleMaxClick}>
                    MAX
                  </MaxButtonStyled>
                </BalanceText>
              </SwapGridText>

              <TokenGrid>
                <TokenSelect onClick={() => setIsFromModalOpen(true)}>
                  <TokenImage
                    src={fromToken.icon}
                    alt={fromToken.symbol}
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.src = "/tokens/placeholder-token.png";
                    }}
                  />
                  <TokenSymbol>{fromToken.symbol}</TokenSymbol>
                  <DropdownIcon open={isFromModalOpen}>
                    <IoChevronDown />
                  </DropdownIcon>
                </TokenSelect>
                <TokenAmount
                  type="text"
                  value={fromAmount}
                  onChange={handleFromAmountChange}
                  placeholder="0.00"
                  disabled={isLoading}
                  maxLength={10}
                  pattern="[0-9]*"
                  inputMode="decimal"
                />
              </TokenGrid>

              <TokenInfo>
                <span>{fromToken.name}</span>
                <TokenUsdValue>
                  ~ ${fromToken.amountInUsd || "0.00"}
                </TokenUsdValue>
              </TokenInfo>
            </SwapBox>

            <SwapButton onClick={handleSwapTokens} disabled={isLoading}>
              <TfiExchangeVertical size={18} />
            </SwapButton>

            <SwapBox2>
              <SwapGridText>
                <SwapText>To</SwapText>
              </SwapGridText>

              <TokenGrid>
                <TokenSelect onClick={() => setIsToModalOpen(true)}>
                  <TokenImage
                    src={toToken.icon}
                    alt={toToken.symbol}
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.src = "/tokens/placeholder-token.png";
                    }}
                  />
                  <TokenSymbol>{toToken.symbol}</TokenSymbol>
                  <DropdownIcon open={isToModalOpen}>
                    <IoChevronDown />
                  </DropdownIcon>
                </TokenSelect>
                <TokenAmount
                  type="text"
                  value={toAmount}
                  readOnly
                  placeholder="0.00"
                  disabled={true}
                  maxLength={10}
                  pattern="[0-9]*"
                  inputMode="decimal"  
                />
              </TokenGrid>

              <TokenInfo>
                <span>{toToken.name}</span>
                <TokenUsdValue>
                  ~ ${toToken.amountInUsd || "0.00"}
                </TokenUsdValue>
              </TokenInfo>
            </SwapBox2>
          </BoxGrid>

          <ExchangeRate>
            1 {fromToken.symbol} = {calculateEstimatedOutput("1")}{" "}
            {toToken.symbol}
          </ExchangeRate>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <ConnectButton
            onClick={handleSwap}
            disabled={isLoading || !!error || !fromAmount}
          >
            {isLoading ? "Processing..." : error ? error : "Swap"}
          </ConnectButton>
        </SwapCard>

        <TokenModal
          isOpen={isFromModalOpen}
          onClose={() => setIsFromModalOpen(false)}
          tokens={availableTokens}
          onSelect={handleFromTokenSelect}
          selectedToken={fromToken}
        />

        <TokenModal
          isOpen={isToModalOpen}
          onClose={() => setIsToModalOpen(false)}
          tokens={availableTokens.filter((t) => t.symbol !== fromToken.symbol)}
          onSelect={handleToTokenSelect}
          selectedToken={toToken}
        />
        <SwapHistory />
      </SwapWrapper>
    </SwapContainer>
  );
};

export default SwapComponent;
