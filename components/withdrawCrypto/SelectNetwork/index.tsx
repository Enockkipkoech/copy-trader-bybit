import React, { useState } from 'react';
import { Title } from '../withdrawusdt/styles';
import { SelectorWrapper } from '@/components/DepositCrypto/styles';
import NetworkSelector from '../NetworkSelector';
import { BottomContainer, ContinueButton, MainContainer, WarningMessage } from './styles';
import { useRouter } from 'next/router';

type NetworkType = "Polygon" | "BSC" | "Ethereum";

const SelectNetwork: React.FC = () => {
    const router = useRouter();
    const [selectedNetwork, setSelectedNetwork] = useState<NetworkType>("BSC");
    const [showWarning, setShowWarning] = useState(false);

    const handleSelect = (_crypto: string, network: NetworkType) => {
        setSelectedNetwork(network);
        setShowWarning(true);
    };

    const handleContinue = () => {
        router.push(`/withdraw/${router.query.symbol}/amount`);
    };

    return (
        <MainContainer $hasWarning={showWarning}>
            <Title>Select Network</Title>
            <SelectorWrapper>
                <NetworkSelector
                    selectedCrypto="USDT"
                    selectedNetwork={selectedNetwork}
                    onSelect={handleSelect}
                />
            </SelectorWrapper>
            {showWarning && (
                <BottomContainer>
                    <WarningMessage>
                        Only send the crypto via the {selectedNetwork} network to avoid permanent loss
                    </WarningMessage>
                    <ContinueButton onClick={handleContinue}>
                        Continue
                    </ContinueButton>
                </BottomContainer>
            )}
        </MainContainer>
    );
};

export default SelectNetwork;