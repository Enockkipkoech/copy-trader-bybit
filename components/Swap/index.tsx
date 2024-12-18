import React, { useState } from "react";
// import { useRouter } from "next/router";
import { TfiExchangeVertical } from "react-icons/tfi";
import { IoChevronDown } from "react-icons/io5";
import { useRouter } from "next/router";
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
} from "./styles";

import TokenModal from "../Modals/tokenModal";

interface Token {
  symbol: string;
  name: string;
  icon: string;
}

interface EditableInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
}

const EditableInput: React.FC<EditableInputProps> = ({
  value,
  onChange,
  placeholder,
}) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    style={{
      width: "100%",
      border: "none",
      background: "transparent",
      fontSize: "24px",
      fontWeight: "500",
      textAlign: "right",
      outline: "none",
      color: "#ffffff",
      padding: "4px 8px",
    }}
  />
);

const Swap = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Swap");
  const [fromToken, setFromToken] = useState<Token>({
    symbol: "ETH",
    name: "Ethereum",
    icon: "/eth.svg",
  });
  const [toToken, setToToken] = useState<Token>({
    symbol: "BTC",
    name: "Bitcoin",
    icon: "/btc.png",
  });
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");

  const [isFromModalOpen, setIsFromModalOpen] = useState(false);
  const [isToModalOpen, setIsToModalOpen] = useState(false);

  const tokens: Token[] = [
    { symbol: "ETH", name: "Ethereum", icon: "/eth.svg" },
    { symbol: "BTC", name: "Bitcoin", icon: "/btc.png" },
    { symbol: "USDT", name: "Tether", icon: "/usdt.svg" },
    { symbol: "USDC", name: "USD Coin", icon: "/usdc.webp" },
    { symbol: "BNB", name: "BNB", icon: "/bnb.svg" },
    { symbol: "TRX", name: "TRX Coin", icon: "/trx.svg" },
    { symbol: "UNI", name: "UNI", icon: "/uni.png" },
  ];

  const tabs = ["Swap"];

  const handleFromAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setFromAmount(value);
    }
  };

  const handleToAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setToAmount(value);
    }
  };

  const handleMaxClick = () => {
    setFromAmount("");
  };

  const handleFromTokenSelect = (token: Token) => {
    setFromToken(token);
    setIsFromModalOpen(false);
  };

  const handleToTokenSelect = (token: Token) => {
    setToToken(token);
    setIsToModalOpen(false);
  };

  return (
    <SwapContainer>
      <SwapWrapper>
        <SwapCard>
          <TabsContainer>
            <TabList>
              {tabs.map((tab) => (
                <Tab
                  key={tab}
                  active={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </Tab>
              ))}
            </TabList>
            <IconsGrid>
              {/* <TokenImage src="/refresh.svg" alt="refresh" />
              <TokenImage src="/add.svg" alt="add" /> */}
              {/* <TokenImage src="/swap.svg" alt="swap" /> */}
              <TokenImage
                src="/timer.svg"
                alt="swap"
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
                  Available: 1.34 ETH
                  <MaxButtonStyled onClick={handleMaxClick}>
                    MAX
                  </MaxButtonStyled>
                </BalanceText>
              </SwapGridText>

              <TokenGrid>
                <TokenSelect onClick={() => setIsFromModalOpen(true)}>
                  <TokenImage src={fromToken.icon} alt={fromToken.symbol} />
                  <TokenSymbol>{fromToken.symbol}</TokenSymbol>
                  <DropdownIcon open={isFromModalOpen}>
                    <IoChevronDown />
                  </DropdownIcon>
                </TokenSelect>
                <EditableInput
                  value={fromAmount}
                  onChange={handleFromAmountChange}
                  placeholder="0.00"
                />
              </TokenGrid>

              <TokenInfo>
                <span>{fromToken.name}</span>
                <span>~ $1,688.23</span>
              </TokenInfo>
            </SwapBox>

            <SwapButton>
              <TfiExchangeVertical size={18} />
            </SwapButton>

            <SwapBox2>
              <SwapGridText>
                <SwapText>To</SwapText>
                <BalanceText>
                  {/* Available: 1.34 ETH */}
                  <MaxButtonStyled onClick={handleMaxClick}>
                    {/* MAX */}
                  </MaxButtonStyled>
                </BalanceText>
              </SwapGridText>

              <TokenGrid>
                <TokenSelect onClick={() => setIsToModalOpen(true)}>
                  <TokenImage src={toToken.icon} alt={toToken.symbol} />
                  <TokenSymbol>{toToken.symbol}</TokenSymbol>
                  <DropdownIcon open={isToModalOpen}>
                    <IoChevronDown />
                  </DropdownIcon>
                </TokenSelect>
                <EditableInput
                  value={toAmount}
                  onChange={handleToAmountChange}
                  placeholder="0.00"
                />
              </TokenGrid>

              <TokenInfo>
                <span>{toToken.name}</span>
                <span>~ $1,688.23</span>
              </TokenInfo>
            </SwapBox2>
          </BoxGrid>

          <ExchangeRate>
            1 {fromToken.symbol} = 0.099234 {toToken.symbol} ($56,653.80)
          </ExchangeRate>

          <ConnectButton>Connect Wallet</ConnectButton>
        </SwapCard>

        <TokenModal
          isOpen={isFromModalOpen}
          onClose={() => setIsFromModalOpen(false)}
          tokens={tokens}
          onSelect={handleFromTokenSelect}
        />
        <TokenModal
          isOpen={isToModalOpen}
          onClose={() => setIsToModalOpen(false)}
          tokens={tokens}
          onSelect={handleToTokenSelect}
        />
      </SwapWrapper>
    </SwapContainer>
  );
};

export default Swap;
