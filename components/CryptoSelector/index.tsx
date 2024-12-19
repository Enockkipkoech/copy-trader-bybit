// components/CryptoSelector/index.tsx
import React, { useState } from 'react';
import { SiTether } from 'react-icons/si';
import { HiChevronDown } from 'react-icons/hi2';
import {
  SelectorButton,
  CoinInfo,
  CoinIcon,
  CoinName,
  NetworkInfo,
  NetworkName,
  DropdownContainer,
  DropdownOption,
  SelectWrapper
} from './styles';

interface Network {
  name: string;
  id: string;
}

interface CryptoOption {
  name: string;
  icon: React.ReactNode;
  networks: Network[];
}

interface CryptoSelectorProps {
  selectedCrypto?: string;
  selectedNetwork?: string;
  onSelect: (crypto: string, network: string) => void;
}

const cryptoOptions: CryptoOption[] = [
  {
    name: 'USDT',
    icon: <SiTether size={20} color="#FFFFFF" />,
    networks: [
      { name: 'Polygon', id: 'polygon' },
      { name: 'BSC', id: 'bsc' },
      { name: 'Ethereum', id: 'eth' }
    ]
  }
  // Add more crypto options here
];

const CryptoSelector: React.FC<CryptoSelectorProps> = ({
  selectedCrypto = 'USDT',
  selectedNetwork = 'Polygon',
  onSelect
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (crypto: string, network: string) => {
    onSelect(crypto, network);
    setIsOpen(false);
  };

  const selectedOption = cryptoOptions.find(option => option.name === selectedCrypto);

  return (
    <SelectWrapper>
      <SelectorButton onClick={() => setIsOpen(!isOpen)}>
        <CoinInfo>
          <CoinIcon>
            {selectedOption?.icon}
          </CoinIcon>
          <CoinName>{selectedCrypto}</CoinName>
        </CoinInfo>
        <NetworkInfo>
          <NetworkName>{selectedNetwork}</NetworkName>
          <HiChevronDown 
            size={20} 
            style={{ 
              color: 'rgba(255,255,255,0.6)',
              transform: isOpen ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s ease'
            }} 
          />
        </NetworkInfo>
      </SelectorButton>

      <DropdownContainer isOpen={isOpen}>
        {cryptoOptions.map(crypto => (
          crypto.networks.map(network => (
            <DropdownOption
              key={`${crypto.name}-${network.id}`}
              onClick={() => handleSelect(crypto.name, network.name)}
            >
              <CoinInfo>
                <CoinIcon>
                  {crypto.icon}
                </CoinIcon>
                <CoinName>{crypto.name}</CoinName>
              </CoinInfo>
              <NetworkName>{network.name}</NetworkName>
            </DropdownOption>
          ))
        ))}
      </DropdownContainer>
    </SelectWrapper>
  );
};

export default CryptoSelector;