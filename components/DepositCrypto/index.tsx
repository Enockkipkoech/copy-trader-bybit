// components/DepositCrypto/DepositUSDT/index.tsx
import React, { useState } from 'react';
import { IoCopyOutline } from 'react-icons/io5';
import {
  PageContainer,
  Title,
  SelectorWrapper,
  QRCodeWrapper,
  QRBorder,
  QRCode,
  AddressBar,
  Address,
  CopyButton,
  Warning
} from './styles';
import CryptoSelector from '../CryptoSelector';

const DepositUSDT: React.FC = () => {
  const [currentCrypto, setCurrentCrypto] = useState('USDT');
  const [currentNetwork, setCurrentNetwork] = useState('Polygon');
  const [address] = useState('0x256d...d7s87');

  const handleSelect = (crypto: string, network: string) => {
    setCurrentCrypto(crypto);
    setCurrentNetwork(network);
    console.log(`Selected ${crypto} on ${network}`);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
  };

  return (
    <PageContainer>
      <Title>Deposit USDT</Title>
      
      <SelectorWrapper>
        <CryptoSelector
          selectedCrypto="USDT"
          selectedNetwork="Polygon"
          onSelect={handleSelect}
        />
      </SelectorWrapper>

      <QRCodeWrapper>
        <QRBorder>
          <QRCode 
            src="/qr-code.png" 
            alt="QR Code for USDT deposit"
          />
          <AddressBar>
            <Address>{address}</Address>
            <CopyButton onClick={handleCopyAddress}>
              <IoCopyOutline size={18} />
            </CopyButton>
          </AddressBar>
        </QRBorder>

        <Warning>
          Only send the crypto via the BSC network to avoid permanent loss
        </Warning>
      </QRCodeWrapper>
    </PageContainer>
  );
};

export default DepositUSDT;