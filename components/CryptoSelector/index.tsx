import React, { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";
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
  NetworkOption,
} from "./styles";

type NetworkType = "Polygon" | "BSC" | "Ethereum";

interface Network {
  name: NetworkType;
  id: string;
}

interface CryptoOption {
  name: string;
  iconPath: string;
  networks: Network[];
}

interface CryptoSelectorProps {
  selectedCrypto?: string;
  selectedNetwork?: NetworkType;
  onSelect: (crypto: string, network: NetworkType) => void;
}

const cryptoOptions: CryptoOption[] = [
  {
    name: "BTC",
    iconPath: "/currency/BTC.svg",
    networks: [{ name: "BSC", id: "bsc" }],
  },
  {
    name: "BNB",
    iconPath: "/currency/BNB.svg",
    networks: [{ name: "BSC", id: "bsc" }],
  },
  {
    name: "USDC",
    iconPath: "/currency/USDC.svg",
    networks: [{ name: "BSC", id: "bsc" }],
  },
  {
    name: "USDT",
    iconPath: "/currency/USDT.svg",
    networks: [{ name: "BSC", id: "bsc" }],
  },
  {
    name: "ETH",
    iconPath: "/currency/ETH.svg",
    networks: [{ name: "BSC", id: "bsc" }],
  },
];

const CryptoSelector: React.FC<CryptoSelectorProps> = ({
  selectedCrypto = "USDT",
  selectedNetwork = "BSC",
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentCrypto, setCurrentCrypto] = useState(selectedCrypto);
  const [currentNetwork, setCurrentNetwork] =
    useState<NetworkType>(selectedNetwork);

  const handleSelect = (crypto: string, network: NetworkType) => {
    setCurrentCrypto(crypto);
    setCurrentNetwork(network);
    onSelect(crypto, network);
    setIsOpen(false);
  };

  const selectedOption = cryptoOptions.find(
    (option) => option.name === currentCrypto
  );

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
              color: "rgba(255,255,255,0.6)",
              transform: isOpen ? "rotate(180deg)" : "none",
              transition: "transform 0.2s ease",
            }}
          />
        </NetworkInfo>
      </SelectorButton>
      <DropdownContainer isOpen={isOpen}>
        {cryptoOptions.map((crypto) =>
          crypto.networks.map((network) => (
            <DropdownOption
              key={`${crypto.name}-${network.id}`}
              onClick={() => handleSelect(crypto.name, network.name)}
            >
              <CoinInfo>
                <CoinIcon className="small">
                  <img src={crypto.iconPath} alt={`${crypto.name} icon`} />
                </CoinIcon>
                <CoinName>{crypto.name}</CoinName>
              </CoinInfo>
              <NetworkOption>
                {currentCrypto === crypto.name &&
                  currentNetwork === network.name && (
                    <img src="/checkmark.png" alt="selected" />
                  )}
                <NetworkName>{network.name}</NetworkName>
              </NetworkOption>
            </DropdownOption>
          ))
        )}
      </DropdownContainer>
    </SelectWrapper>
  );
};

export default CryptoSelector;
