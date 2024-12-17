import React, { useState } from 'react';
import styled from 'styled-components';
import { IoClose, IoSearchOutline } from 'react-icons/io5';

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
`;

const QuickToken = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: #2c3038;
  border: none;
  border-radius: 12px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  
  &:hover {
    background-color: #353a44;
  }
`;

const TokenListTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #fff;
`;

const TokenList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 300px;
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #2c3038;
    border-radius: 3px;
  }
`;

const TokenItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  
  &:hover {
    background-color: #2c3038;
  }
`;

const TokenInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const TokenIcon = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
`;

const TokenSymbol = styled.span`
  font-weight: 500;
  font-size: 16px;
`;

const TokenBalance = styled.div`
  text-align: right;
`;

const TokenAmount = styled.div`
  font-weight: 500;
  font-size: 16px;
`;

const TokenValue = styled.div`
  color: #6c757d;
  font-size: 14px;
`;

interface Token {
  symbol: string;
  name: string;
  icon: string;
}

interface TokenModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: Token[];
  onSelect: (token: Token) => void;
}

const TokenModal: React.FC<TokenModalProps> = ({ isOpen, onClose, tokens, onSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  if (!isOpen) return null;
  
  const quickTokens = ['USDT', 'TRX', 'UNI'];
  
  const filteredTokens = tokens.filter(token =>
    token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer onClick={e => e.stopPropagation()}>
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
            placeholder="Search token name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </SearchContainer>
        
        <QuickTokens>
          {quickTokens.map(symbol => {
            const token = tokens.find(t => t.symbol === symbol);
            if (!token) return null;
            return (
              <QuickToken key={symbol} onClick={() => onSelect(token)}>
                <TokenIcon src={token.icon} alt={symbol} />
                {symbol}
              </QuickToken>
            );
          })}
        </QuickTokens>
        
        <TokenListTitle>Token Name</TokenListTitle>
        
        <TokenList>
          {filteredTokens.map(token => (
            <TokenItem key={token.symbol} onClick={() => onSelect(token)}>
              <TokenInfo>
                <TokenIcon src={token.icon} alt={token.symbol} />
                <TokenSymbol>{token.symbol}</TokenSymbol>
              </TokenInfo>
              <TokenBalance>
                <TokenAmount>1,001.26</TokenAmount>
                <TokenValue>$234.89</TokenValue>
              </TokenBalance>
            </TokenItem>
          ))}
        </TokenList>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default TokenModal;