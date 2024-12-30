import React from "react";
import { useRouter } from 'next/router';
import { PageContainer} from "../DepositCrypto/styles";
import {  Amount, CoinIcon,  CoinInfo,  Item, Text, Title, Wrapper } from "./styles";
import { MdChevronRight } from "react-icons/md";


export interface CryptoAsset {
    id: string;
    symbol: string;
    icon: string;
    balance: number;
}


export const cryptoAssets: CryptoAsset[] = [
    {
        id: 'usdt',
        symbol: 'USDT',
        icon: '/usdt.svg',
        balance: 24.98
    },
    {
        id: 'btc',
        symbol: 'BTC',
        icon: '/btc.png',
        balance: 0.0234
    },
    {
        id: 'eth',
        symbol: 'ETH',
        icon: '/eth.svg',
        balance: 1.45
    },
    {
        id: 'bnb',
        symbol: 'BNB',
        icon: '/bnb.svg',
        balance: 3.56
    }
];


const WithdrawCrypto: React.FC = () => {

    const router = useRouter();
   
    const handleAssetSelect = (assetId: string) => {
        router.push(`/withdraw/${assetId.toUpperCase()}/USDT`);
    };

    return (
        <PageContainer>
            <Title>Select Asset to Withdraw</Title>
            <Wrapper>
                {cryptoAssets.map((asset) => (
                    <Item 
                        key={asset.id}
                        onClick={() => handleAssetSelect(asset.id)}
                    >
                        <CoinInfo>
                            <CoinIcon className="small">
                                <img 
                                    src={asset.icon} 
                                    alt={asset.symbol}
                                />
                            </CoinIcon>
                            <Text>{asset.symbol}</Text>
                            <Amount>
                                {asset.balance.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 8
                                })}
                            </Amount>
                            <MdChevronRight size={24} color="#6F767E" />
                        </CoinInfo>
                    </Item>
                ))}
            </Wrapper>
        </PageContainer>
    );
};
export default WithdrawCrypto;