import React, { useState } from "react";
import { useRouter } from "next/router";
import { TfiExchangeVertical } from "react-icons/tfi";
import { IoMdNotificationsOutline } from "react-icons/io";
import {
  IoChevronBackOutline,
  IoPersonSharp,
  IoChevronDown,
} from "react-icons/io5";
import {
  SwapContainer,
  SwapWrapper,
  TopBar,
  BarGrid,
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
  DropdownMenu,
  DropdownItem,
  TokenInfo,
  SwapButton,
  IconButton,
  ExchangeRate,
  ConnectButton,
  BalanceText,
  MaxButtonStyled,
} from "./styles";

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
  const [fromToken, setFromToken] = useState({
    symbol: "ETH",
    name: "Ethereum",
    icon: "/eth.svg",
  });
  const [toToken, setToToken] = useState({
    symbol: "BTC",
    name: "Bitcoin",
    icon: "/btc.png",
  });
  const [fromDropdownOpen, setFromDropdownOpen] = useState(false);
  const [toDropdownOpen, setToDropdownOpen] = useState(false);
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");

  const tokens = [
    { symbol: "ETH", name: "Ethereum", icon: "/eth.svg" },
    { symbol: "BTC", name: "Bitcoin", icon: "/btc.png" },
  ];

  const tabs = ["Swap", "Limit", "P2P"];

  const handleBackClick = () => {
    router.push("/");
  };

  const handleFromAmountChange = (e: any) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setFromAmount(value);
    }
  };

  const handleToAmountChange = (e: any) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setToAmount(value);
    }
  };

  const handleMaxClick = () => {
    setFromAmount("");
  };

  return (
    <SwapContainer>
      <SwapWrapper>
        <TopBar>
          <IconButton onClick={handleBackClick}>
            <IoChevronBackOutline size={22} />
          </IconButton>
          <BarGrid>
            <IconButton>
              <IoMdNotificationsOutline size={24} />
            </IconButton>
            <IconButton>
              <IoPersonSharp />
            </IconButton>
          </BarGrid>
        </TopBar>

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
              <TokenImage src="/refresh.svg" alt="refresh" />
              <TokenImage src="/add.svg" alt="add" />
              <TokenImage src="/swap.svg" alt="swap" />
            </IconsGrid>
          </TabsContainer>

          <BoxGrid>
            <SwapBox>
              <SwapGridText>
                <SwapText>You Sell</SwapText>
                <BalanceText>
                  Balance: 0
                  <MaxButtonStyled onClick={handleMaxClick}>
                    MAX
                  </MaxButtonStyled>
                </BalanceText>
              </SwapGridText>

              <TokenGrid>
                <div style={{ position: "relative" }}>
                  <TokenSelect
                    onClick={() => setFromDropdownOpen(!fromDropdownOpen)}
                  >
                    <TokenImage src={fromToken.icon} alt={fromToken.symbol} />
                    <TokenSymbol>{fromToken.symbol}</TokenSymbol>
                    <DropdownIcon open={fromDropdownOpen}>
                      <IoChevronDown />
                    </DropdownIcon>
                  </TokenSelect>

                  {fromDropdownOpen && (
                    <DropdownMenu>
                      {tokens.map((token) => (
                        <DropdownItem
                          key={token.symbol}
                          onClick={() => {
                            setFromToken(token);
                            setFromDropdownOpen(false);
                          }}
                        >
                          <TokenImage src={token.icon} alt={token.symbol} />
                          <TokenSymbol>{token.symbol}</TokenSymbol>
                        </DropdownItem>
                      ))}
                    </DropdownMenu>
                  )}
                </div>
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
                <SwapText>You Buy</SwapText>
                <BalanceText>
                  Balance: 0
                  <MaxButtonStyled onClick={handleMaxClick}>
                    MAX
                  </MaxButtonStyled>
                </BalanceText>
              </SwapGridText>

              <TokenGrid>
                <div style={{ position: "relative" }}>
                  <TokenSelect
                    onClick={() => setToDropdownOpen(!toDropdownOpen)}
                  >
                    <TokenImage src={toToken.icon} alt={toToken.symbol} />
                    <TokenSymbol>{toToken.symbol}</TokenSymbol>
                    <DropdownIcon open={toDropdownOpen}>
                      <IoChevronDown />
                    </DropdownIcon>
                  </TokenSelect>

                  {toDropdownOpen && (
                    <DropdownMenu>
                      {tokens.map((token) => (
                        <DropdownItem
                          key={token.symbol}
                          onClick={() => {
                            setToToken(token);
                            setToDropdownOpen(false);
                          }}
                        >
                          <TokenImage src={token.icon} alt={token.symbol} />
                          <TokenSymbol>{token.symbol}</TokenSymbol>
                        </DropdownItem>
                      ))}
                    </DropdownMenu>
                  )}
                </div>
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

          <ExchangeRate>1 ETH = 0.099234 BTC ($56,653.80)</ExchangeRate>

          <ConnectButton>Connect Wallet</ConnectButton>
        </SwapCard>
      </SwapWrapper>
    </SwapContainer>
  );
};

export default Swap;
