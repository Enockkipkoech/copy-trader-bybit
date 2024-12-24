import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { IoClose, IoSearchOutline } from "react-icons/io5";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background-color: #1a1d26;
  border-radius: 20px;
  width: 100%;
  max-width: 380px;
  padding: 20px;
  color: white;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const ModalTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  color: #fff;
  font-family: "DM Sans", sans-serif;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #fff;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  margin-bottom: 16px;
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #6c757d;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px 12px 40px;
  background-color: #2c3038;
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 16px;
  font-family: "DM Sans", sans-serif;
  transition: background-color 0.2s;

  &::placeholder {
    color: #6c757d;
  }

  &:focus {
    outline: none;
    background-color: #353a44;
  }
`;

const QuickTokens = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  overflow-x: auto;
  padding-bottom: 4px;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #2c3038;
    border-radius: 2px;
  }
`;

const QuickToken = styled.button<{ selected?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: ${(props) => (props.selected ? "#353a44" : "#2c3038")};
  border: none;
  border-radius: 12px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  font-family: "DM Sans", sans-serif;
  white-space: nowrap;
  transition: background-color 0.2s;

  &:hover {
    background-color: #353a44;
  }

  img {
    width: 20px;
    height: 20px;
    border-radius: 50%;
  }
`;

const TokenList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 300px;
  overflow-y: auto;
  padding-right: 4px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #2c3038;
    border-radius: 2px;
  }
`;

const TokenItem = styled.div<{ selected?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: ${(props) => (props.selected ? "#353a44" : "transparent")};

  &:hover {
    background-color: #2c3038;
  }
`;

const TokenInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const TokenImage = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  opacity: 1;
  transition: opacity 0.2s;

  &[data-loading="true"] {
    opacity: 0.5;
  }
`;

const TokenDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const TokenSymbol = styled.div`
  font-weight: 500;
  font-size: 16px;
  color: white;
  font-family: "DM Sans", sans-serif;
`;

const TokenName = styled.div`
  color: #6c757d;
  font-size: 12px;
  font-family: "DM Sans", sans-serif;
`;

const TokenValues = styled.div`
  text-align: right;
  font-family: "DM Sans", sans-serif;
`;

const TokenBalance = styled.div`
  font-weight: 500;
  font-size: 16px;
  color: white;
`;

const TokenPrice = styled.div`
  color: #6c757d;
  font-size: 14px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 20px;
  color: #6c757d;
  font-family: "DM Sans", sans-serif;
`;

interface Token {
  address: string;
  symbol: string;
  name: string;
  icon: string;
  balance?: string;
  amountInUsd?: string;
}

interface TokenModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: Token[];
  onSelect: (token: Token) => void;
  selectedToken?: Token;
}

const DEFAULT_TOKENS = ["USDT", "USDC", "BNB"];

export const TokenModal: React.FC<TokenModalProps> = ({
  isOpen,
  onClose,
  tokens,
  onSelect,
  selectedToken,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredTokens, setFilteredTokens] = useState<Token[]>(tokens);

  useEffect(() => {
    const filtered = tokens.filter(
      (token) =>
        token.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        token.symbol?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const sorted = [...filtered].sort((a, b) => {
      if (a.symbol === selectedToken?.symbol) return -1;
      if (b.symbol === selectedToken?.symbol) return 1;
      if (
        DEFAULT_TOKENS.includes(a.symbol) &&
        !DEFAULT_TOKENS.includes(b.symbol)
      )
        return -1;
      if (
        !DEFAULT_TOKENS.includes(a.symbol) &&
        DEFAULT_TOKENS.includes(b.symbol)
      )
        return 1;
      return Number(b.amountInUsd || 0) - Number(a.amountInUsd || 0);
    });

    setFilteredTokens(sorted);
  }, [searchQuery, tokens, selectedToken]);

  if (!isOpen) return null;

  const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    const img = event.target as HTMLImageElement;
    const symbol = img.alt.toLowerCase();
    img.src = `/tokens/${symbol}.svg`;
    img.setAttribute("data-loading", "false");
  };

  const formatBalance = (value?: string) => {
    if (!value) return "0";
    const num = parseFloat(value);
    return num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
    });
  };

  const formatUsd = (value?: string) => {
    if (!value) return "$0.00";
    const num = parseFloat(value);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <ModalOverlay onClick={handleOverlayClick}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>Select Token</ModalTitle>
          <CloseButton onClick={onClose}>
            <IoClose />
          </CloseButton>
        </ModalHeader>

        <SearchContainer>
          <SearchIcon>
            <IoSearchOutline size={20} />
          </SearchIcon>
          <SearchInput
            placeholder="Search by name or symbol"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        </SearchContainer>

        <QuickTokens>
          {DEFAULT_TOKENS.map((symbol) => {
            const token = tokens.find((t) => t.symbol === symbol);
            if (!token) return null;
            return (
              <QuickToken
                key={symbol}
                onClick={() => onSelect(token)}
                selected={selectedToken?.symbol === symbol}
              >
                <TokenImage
                  src={token.icon}
                  alt={symbol}
                  data-loading="true"
                  onLoad={(e) =>
                    e.currentTarget.setAttribute("data-loading", "false")
                  }
                  onError={handleImageError}
                />
                {symbol}
              </QuickToken>
            );
          })}
        </QuickTokens>

        <TokenList>
          {filteredTokens.length > 0 ? (
            filteredTokens.map((token) => (
              <TokenItem
                key={token.symbol}
                onClick={() => onSelect(token)}
                selected={selectedToken?.symbol === token.symbol}
              >
                <TokenInfo>
                  <TokenImage
                    src={token.icon}
                    alt={token.symbol}
                    data-loading="true"
                    onLoad={(e) =>
                      e.currentTarget.setAttribute("data-loading", "false")
                    }
                    onError={handleImageError}
                  />
                  <TokenDetails>
                    <TokenSymbol>{token.symbol}</TokenSymbol>
                    <TokenName>{token.name}</TokenName>
                  </TokenDetails>
                </TokenInfo>
                <TokenValues>
                  <TokenBalance>{formatBalance(token.balance)}</TokenBalance>
                  <TokenPrice>{formatUsd(token.amountInUsd)}</TokenPrice>
                </TokenValues>
              </TokenItem>
            ))
          ) : (
            <EmptyState>No tokens found</EmptyState>
          )}
        </TokenList>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default TokenModal;
