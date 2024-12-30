import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { PageContainer } from "../DepositCrypto/styles";
import {
  Amount,
  CoinIcon,
  CoinInfo,
  Item,
  Text,
  Title,
  Wrapper
} from "./styles";
import { MdChevronRight } from "react-icons/md";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useQuery } from "@apollo/client";
import { Iwallet } from "@/types/wallet";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";

const WithdrawCrypto: React.FC = () => {
  const router = useRouter();

  //local states
  const [assets, setAssets] = useState<Iwallet[]>([]);

  const handleAssetSelect = (assetId: string) => {
    router.push(`/withdraw/${assetId.toUpperCase()}/network`);
  };

  const { data: wallet, refetch: refetchWallet } = useQuery(CRYPTO_WALLET);

  useEffect(() => {
    if (wallet) {
      // sort by asset balances
      const sortedAssets = [...wallet.myCryptoWallet].sort(
        (a: Iwallet, b: Iwallet) =>
          parseFloat(b.balance) - parseFloat(a.balance)
      );
      setAssets(sortedAssets);
    }
  }, [wallet]);

  //refetchWallet every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchWallet();
    }, 30000);
    return () => clearInterval(interval);
  }, [refetchWallet]);

  return (
    <PageContainer>
      <Title>Select Asset to Withdraw</Title>
      <Wrapper>
        {assets.map((asset, index) => (
          <Item key={index} onClick={() => handleAssetSelect(asset.symbol)}>
            <CoinInfo>
              <CoinIcon className="small">
                <img src={`/currency/${asset.symbol}.svg`} alt="crypto" />{" "}
              </CoinIcon>
              <Text>{asset.info.name}</Text>
              <Amount>
                {/* {FormatWithSubscriptZeros({ value: parseFloat(asset.balance) })} */}
                <FormatWithSubscriptZeros value={parseFloat(asset.balance)} />
                &nbsp;{asset.symbol}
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
