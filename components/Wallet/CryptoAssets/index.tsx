import React, { useEffect } from "react";
import { Fade } from "react-awesome-reveal";
import * as AssetStyles from "@/components/Transactions/styles";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { FiatWallet, Iwallet } from "@/types/wallet";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { useQuery } from "@apollo/client";
import WalletLoadersAssetsAndTx from "@/components/SkeletonLoader/walletLoadersAssetsAndTx";

const Hr24Change = ({ value }: { value: number }) => {
  const isNegative = value < 0;
  const formattedValue = Math.abs(value).toFixed(2);
  const color = isNegative ? "#FF0000" : "#00C805";
  const sign = isNegative ? "-" : "+"; // Show minus for negative and plus for positive

  return (
    <span style={{ color, marginLeft: "10px" }}>
      ({sign}
      {formattedValue}%) {/* Cleanly display the percentage with sign */}
    </span>
  );
};

interface CryptoAsset {
  assets: Iwallet[];
  fiatWallet: FiatWallet;
  isLoadingAssets?: boolean;
}

const CryptoAssets: React.FC<CryptoAsset> = ({
  assets,
  fiatWallet,
  isLoadingAssets,
}) => {
  const {
    data: currencyRates,
    // loading: isLoadingCurrencyRates,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "USD",
        currency: "KES",
        value: fiatWallet?.balance?.toString(),
      },
    },
  });

  //refetch currency rates every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchCurrencyRates();
    }, 30000);
    return () => clearInterval(interval);
  }, [refetchCurrencyRates]);

  if (isLoadingAssets) {
    return <WalletLoadersAssetsAndTx isAssets={true} />;
  }

  return (
    <AssetStyles.TransactionsList>
      <Fade cascade duration={5} style={{ zIndex: 1 }}>
        {assets.map((asset: Iwallet, index: number) => (
          <AssetStyles.TransactionItem key={index}>
            <AssetStyles.LeftSection>
              <AssetStyles.IconWrapper>
                <img src={`/currency/${asset?.symbol}.svg`} alt="crypto" />
              </AssetStyles.IconWrapper>
              <AssetStyles.TransactionInfo>
                <AssetStyles.TransactionType>
                  {asset?.symbol}
                </AssetStyles.TransactionType>
                <AssetStyles.TransactionDate style={{ gap: "1px" }}>
                  <FormatWithSubscriptZeros value={asset?.info?.price} />
                  {Hr24Change({ value: asset?.info?.percent_change_24h })}
                </AssetStyles.TransactionDate>
              </AssetStyles.TransactionInfo>
            </AssetStyles.LeftSection>
            <AssetStyles.RightSection>
              <AssetStyles.CryptoAmount style={{ color: "#fff" }}>
                <FormatWithSubscriptZeros value={parseFloat(asset?.balance)} />
                &nbsp;
                {asset.symbol}
              </AssetStyles.CryptoAmount>
              <AssetStyles.FiatAmount>
                <FormatWithSubscriptZeros
                  value={parseFloat(asset?.amountInUsd)}
                />
                &nbsp; USD
              </AssetStyles.FiatAmount>
            </AssetStyles.RightSection>
          </AssetStyles.TransactionItem>
        ))}

        <AssetStyles.TransactionItem>
          <AssetStyles.LeftSection>
            <AssetStyles.IconWrapper
              style={{
                backgroundColor: "#ffffff10",
              }}
            >
              <img
                src={`/currency/USD.svg`}
                alt="crypto"
                style={{ width: "28px", height: "28px" }}
              />
            </AssetStyles.IconWrapper>
            <AssetStyles.TransactionInfo>
              <AssetStyles.TransactionType>USD</AssetStyles.TransactionType>
              <AssetStyles.TransactionDate style={{ gap: "1px" }}>
                {/* <FormatWithSubscriptZeros value={0.0} /> */}
                {/* {Hr24Change({ value: 0 })} */}
              </AssetStyles.TransactionDate>
            </AssetStyles.TransactionInfo>
          </AssetStyles.LeftSection>
          <AssetStyles.RightSection>
            <AssetStyles.CryptoAmount style={{ color: "#fff" }}>
              <FormatWithSubscriptZeros
                value={
                  parseFloat(currencyRates?.currencyRate?.data?.value) || 0
                }
              />
              &nbsp;USD
              {/* {asset.symbol} */}
            </AssetStyles.CryptoAmount>
            {/* <AssetStyles.FiatAmount>
              <FormatWithSubscriptZeros
                value={
                  parseFloat(currencyRates?.currencyRate?.data?.value) || 0
                }
              />
              &nbsp;USD
            </AssetStyles.FiatAmount> */}
          </AssetStyles.RightSection>
        </AssetStyles.TransactionItem>
      </Fade>
    </AssetStyles.TransactionsList>
  );
};

export default CryptoAssets;
