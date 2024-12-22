// components/DepositCrypto/DepositUSDT/index.tsx
import React, { useState } from 'react';
import { IoCopyOutline } from 'react-icons/io5';
import { QRCodeSVG } from 'qrcode.react';
import {
  PageContainer,
  Title,
  SelectorWrapper,
  QRCodeWrapper,
  QRBorder,
  AddressBar,
  Address,
  CopyButton,
  Warning,
  QRCodeContainer,
} from './styles';
import CryptoSelector from '../CryptoSelector';

type NetworkType = 'Polygon' | 'BSC' | 'Ethereum';

interface WalletAddresses {
  [key: string]: string;
  Polygon: string;
  BSC: string;
  Ethereum: string;
}

interface NetworkIcons {
  [key: string]: string;
  Polygon: string;
  BSC: string;
  Ethereum: string;
}

const WALLET_ADDRESSES: WalletAddresses = {
  'Polygon': '0x256d8f7a1b3d9e23f2c782eb7f1f782e7d7s87',
  'BSC': '0x4a89d2b8c76e4f796e3f06f8983f3c2881d7r92',
  'Ethereum': '0x9c45e7b2f8d4a6b9c1d2e3f4a5b6c7d8e9f0a1'
};

const NETWORK_ICONS: NetworkIcons = {
  'Polygon': '/polygon-icon.svg',
  'BSC': '/bnb.svg',
  'Ethereum': '/eth.svg'
};

const DepositUSDT: React.FC = () => {
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkType>('Polygon');
  const currentAddress = WALLET_ADDRESSES[selectedNetwork];

  const handleSelect = (crypto: string, network: NetworkType) => {
    setSelectedNetwork(network);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(currentAddress);
  };

  return (
    <PageContainer>
      <Title>Deposit USDT</Title>
     
      <SelectorWrapper>
        <CryptoSelector
          selectedCrypto="USDT"
          selectedNetwork={selectedNetwork}
          onSelect={handleSelect}
        />
      </SelectorWrapper>

      <QRCodeWrapper>
        <QRBorder>
          <QRCodeContainer>
            <QRCodeSVG
              value={currentAddress}
              size={240}
              level="H"
              includeMargin={true}
              bgColor="#FFFFFF"
              fgColor="#000000"
              imageSettings={{
                src: NETWORK_ICONS[selectedNetwork],
                height: 40,
                width: 40,
                excavate: true,
              }}
            />
          </QRCodeContainer>
          <AddressBar>
            <Address>{`${currentAddress.slice(0, 6)}...${currentAddress.slice(-4)}`}</Address>
            <CopyButton onClick={handleCopyAddress}>
              <IoCopyOutline size={18} />
            </CopyButton>
          </AddressBar>
        </QRBorder>
        <Warning>
          Only send the crypto via the {selectedNetwork} network to avoid permanent loss
        </Warning>
      </QRCodeWrapper>
    </PageContainer>
  );
};

export default DepositUSDT;