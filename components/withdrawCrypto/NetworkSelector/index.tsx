import React, { useState, useEffect } from "react";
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
interface NetworkOption {
    name: string;
    iconPath: string;
    shortName: NetworkType; 
    networkIcon: string;
}

interface NetworkSelectorProps {
    selectedCrypto: string;
    selectedNetwork: NetworkType;
    onSelect: (crypto: string, network: NetworkType) => void;
}

const networkOptions: NetworkOption[] = [
    {
        name: "Binance Smart Chain",
        iconPath: "/usdt.svg",
        shortName: "BSC" as NetworkType, 
        networkIcon: "/bnb.svg"
    },
    {
        name: "Tron",
        iconPath: "/usdt.svg",
        shortName: "TRON" as NetworkType,
        networkIcon: "/trx.svg"
    },
    {
        name: "Ethereum Mainnet",
        iconPath: "/usdt.svg",
        shortName: "Ethereum" as NetworkType,
        networkIcon: "/eth.svg"
    }
];

const NetworkSelector: React.FC<NetworkSelectorProps> = ({ selectedCrypto, selectedNetwork, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(networkOptions.find(opt => opt.shortName === selectedNetwork) || networkOptions[0]);

    useEffect(() => {
        const networkOption = networkOptions.find(opt => opt.shortName === selectedNetwork);
        if (networkOption) {
            setSelected(networkOption);
        }
    }, [selectedNetwork]);

    const handleSelect = (option: NetworkOption) => {
        setSelected(option);
        setIsOpen(false);
        onSelect(selectedCrypto, option.shortName);
    };

    return (
        <SelectWrapper>
            <SelectorButton $isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
                <CoinInfo>
                    <CoinIcon className="small">
                        <img src={selected.iconPath} alt={selected.name} />
                        <img className="network-icon" src={selected.networkIcon} alt={`${selected.shortName} network`} />
                    </CoinIcon>
                    <CoinName>{selected.name}</CoinName>
                </CoinInfo>
                <NetworkInfo>
                    <img src="/checkmark.png" alt="selected" />
                    <HiChevronDown size={20}
                        style={{
                            color: "rgba(255,255,255,0.6)",
                            transform: isOpen ? "rotate(180deg)" : "none",
                            transition: "transform 0.2s ease",
                        }}
                    />
                </NetworkInfo>
            </SelectorButton>
            <DropdownContainer isOpen={isOpen}>
                {networkOptions.map((option) => (
                    <DropdownOption
                        key={option.name}
                        onClick={() => handleSelect(option)}
                    >
                        <CoinInfo>
                            <CoinIcon className="small">
                                <img src={option.iconPath} alt={option.name} />
                                <img className="network-icon" src={option.networkIcon} alt={`${option.shortName} network`} />
                            </CoinIcon>
                            <CoinName>{option.name}</CoinName>
                        </CoinInfo>
                        <NetworkOption>
                            {selected.name === option.name && (
                                <img src="/checkmark.png" alt="selected" />
                            )}
                            <NetworkName>{option.shortName}</NetworkName>
                        </NetworkOption>
                    </DropdownOption>
                ))}
            </DropdownContainer>
        </SelectWrapper>
    );
};

export default NetworkSelector;