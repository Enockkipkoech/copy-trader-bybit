import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import { TfiExchangeVertical } from "react-icons/tfi";
import { IoChevronDown } from "react-icons/io5";
import { useMutation, useQuery } from "@apollo/client";
import toast from "react-hot-toast";

import TokenModal from "../Modals/tokenModal";
import {
  SwapContainer,
  SwapWrapper,
  SwapCard,
  TabsContainer,
  TabList,
  Tab,
  IconsGrid,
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
  address?: string;
}

const SUPPORTED_TOKENS = {
  USDC: {
    symbol: "USDC",
    name: "USD Coin",
    icon: "/usdc.webp",
    address: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
  },
  USDT: {
    symbol: "USDT",
    name: "Tether USD",
    icon: "/usdt.svg",
    address: "0xdac17f958d2ee523a2206206994597c13d831ec7",
  },
  ETH: {
    symbol: "ETH",
    name: "Ethereum",
    icon: "/eth.svg",
    address: "0x0000000000000000000000000000000000000000",
  },
  BNB: {
    symbol: "BNB",
    name: "Binance Coin",
    icon: "/bnb.svg",
    address: "0x0000000000000000000000000000000000000000",
  },
  BTC: {
    symbol: "BTC",
    name: "Bitcoin",
    icon: "/btc.png",
    address: "0x2260fac5e5542a773aa44fbcfedf7c193bc2c599",
  },
} as const;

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

  const [createSwapTransaction] = useMutation(CREATE_SWAP_CRYPTO_TRANSACTION, {
    onError: (error) => {
      console.error("Swap error:", error);
      setError(error.message || "Transaction failed. Please try again.");
      setIsLoading(false);
      toast.error(error.message || "Transaction failed. Please try again.");
    },
    onCompleted: () => {
      toast.success("Swap completed successfully");
      refetchWallet();
      setIsLoading(false);
      resetForm();
    },
  });

  const availableTokens = useMemo(() => {
    if (!walletData?.myCryptoWallet) return Object.values(SUPPORTED_TOKENS);

    return Object.values(SUPPORTED_TOKENS).map((token) => {
      const walletToken = walletData.myCryptoWallet.find(
        (wt: { symbol: string }) => wt.symbol === token.symbol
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

  const handleFromAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      const numValue = parseFloat(value);
      const availableBalance = parseFloat(fromToken.balance || "0");

      if (value === "" || !isNaN(numValue)) {
        if (numValue > availableBalance) {
          setError(`Insufficient ${fromToken.symbol} balance`);
        } else {
          setError(null);
        }
        setFromAmount(value);
        updateToAmount(value);
      }
    }
  };

  const calculateEstimatedOutput = (amount: string, from: Token, to: Token) => {
    if (!amount || isNaN(parseFloat(amount))) return "";
    const rate = getExchangeRate(from.symbol, to.symbol);
    return (parseFloat(amount) * rate).toFixed(6);
  };

  const updateToAmount = (value: string) => {
    if (!value || isNaN(parseFloat(value))) {
      setToAmount("");
      return;
    }
    const estimatedOutput = calculateEstimatedOutput(value, fromToken, toToken);
    setToAmount(estimatedOutput);
  };

  const getExchangeRate = (fromSymbol: string, toSymbol: string): number => {
    const rates: Record<string, Record<string, number>> = {
      USDC: { USDT: 0.999, ETH: 0.000425, BTC: 0.000023 },
      USDT: { USDC: 1.001, ETH: 0.000426, BTC: 0.000023 },
      ETH: { USDC: 2352.94, USDT: 2352.94, BTC: 0.054 },
      BTC: { USDC: 43478.26, USDT: 43478.26, ETH: 18.52 },
    };
    return rates[fromSymbol]?.[toSymbol] || 1;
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
      setFromAmount(fromToken.balance);
      updateToAmount(fromToken.balance);
      setError(null);
    }
  };

  const resetForm = () => {
    setFromAmount("");
    setToAmount("");
    setError(null);
  };

  const handleSwap = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    const numAmount = parseFloat(fromAmount);
    const availableBalance = parseFloat(fromToken.balance || "0");

    if (numAmount > availableBalance) {
      setError(`Insufficient ${fromToken.symbol} balance`);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await createSwapTransaction({
        variables: {
          data: {
            amountIn: fromAmount,
            tokenIn: fromToken.address,
            tokenOut: toToken.address,
          },
        },
      });
    } catch (err) {
      console.error("Swap execution error:", err);
      setError("Failed to execute swap. Please try again.");
      setIsLoading(false);
    }
  };

  const handleFromTokenSelect = (token: Token) => {
    if (token.symbol === toToken.symbol) {
      setToToken(fromToken);
    }
    setFromToken(token);
    setIsFromModalOpen(false);
    updateToAmount(fromAmount);
  };

  const handleToTokenSelect = (token: Token) => {
    if (token.symbol === fromToken.symbol) {
      setFromToken(toToken);
    }
    setToToken(token);
    setIsToModalOpen(false);
    updateToAmount(fromAmount);
  };

  return (
    <SwapContainer onClick={handleOverlayClick}>
      <SwapWrapper>
        <SwapCard>
          <TabsContainer>
            <TabList>
              <Tab active={true}>Swap</Tab>
            </TabList>
            <IconsGrid>
              <TokenImage
                src="/timer.svg"
                alt="History"
                onClick={() => router.push("/swap-history")}
                style={{ cursor: "pointer" }}
              />
            </IconsGrid>
          </TabsContainer>

          <BoxGrid>
            <SwapBox>
              <SwapGridText>
                <SwapText>From</SwapText>
                <BalanceText>
                  Available: {fromToken.balance || "0"} {fromToken.symbol}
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
                />
              </TokenGrid>

              <TokenInfo>
                <span>{fromToken.name}</span>
                <TokenUsdValue>
                  ~ ${fromToken.amountInUsd || "0.00"}
                </TokenUsdValue>
              </TokenInfo>
            </SwapBox>

            <SwapButton onClick={handleSwapTokens}>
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
            1 {fromToken.symbol} ={" "}
            {calculateEstimatedOutput("1", fromToken, toToken)} {toToken.symbol}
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
      </SwapWrapper>
    </SwapContainer>
  );
};

export default SwapComponent;
