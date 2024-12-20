import React, { useState } from 'react';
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
  SelectWrapper,
  NetworkOption
} from './styles';

interface Network {
  name: string;
  id: string;
}

interface CryptoOption {
  name: string;
  iconPath: string;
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
    iconPath: '/usdt.svg',
    networks: [
      { name: 'Polygon', id: 'polygon' },
      { name: 'BSC', id: 'bsc' },
      { name: 'Ethereum', id: 'eth' }
    ]
  }
];

const CryptoSelector: React.FC<CryptoSelectorProps> = ({
  selectedCrypto = 'USDT',
  selectedNetwork = 'Polygon',
  onSelect
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentCrypto, setCurrentCrypto] = useState(selectedCrypto);
  const [currentNetwork, setCurrentNetwork] = useState(selectedNetwork);

  const handleSelect = (crypto: string, network: string) => {
    setCurrentCrypto(crypto);
    setCurrentNetwork(network);
    onSelect(crypto, network);
    setIsOpen(false);
  };

  const selectedOption = cryptoOptions.find(option => option.name === currentCrypto);

  return (
    <SelectWrapper>
      <SelectorButton onClick={() => setIsOpen(!isOpen)}>
        <CoinInfo>
          <CoinIcon className="small">
            <img
              src={selectedOption?.iconPath}
              alt={`${selectedOption?.name} icon`}
            />
          </CoinIcon>
          <CoinName>{currentCrypto}</CoinName>
        </CoinInfo>
        <NetworkInfo>
          <NetworkName>{currentNetwork}</NetworkName>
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
                <CoinIcon className="small">
                  <img
                    src={crypto.iconPath}
                    alt={`${crypto.name} icon`}
                  />
                </CoinIcon>
                <CoinName>{crypto.name}</CoinName>
              </CoinInfo>
              <NetworkOption>
                {currentCrypto === crypto.name && currentNetwork === network.name && (
                  <img src="/checkmark.png" alt="selected" />
                )}
                <NetworkName>{network.name}</NetworkName>
              </NetworkOption>
            </DropdownOption>
          ))
        ))}
      </DropdownContainer>
    </SelectWrapper>
  );
};

export default CryptoSelector;