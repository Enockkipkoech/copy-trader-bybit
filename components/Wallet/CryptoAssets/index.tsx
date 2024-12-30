import React from "react";
import { Fade } from "react-awesome-reveal";
import * as AssetStyles from "@/components/Transactions/styles";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { Iwallet } from "@/types/wallet";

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
}

const CryptoAssets: React.FC<CryptoAsset> = ({ assets }) => {
  return (
    <AssetStyles.TransactionsList>
      <Fade cascade duration={5} style={{ zIndex: 1 }}>
        {assets.map((asset: Iwallet, index: number) => (
          <AssetStyles.TransactionItem key={index}>
            <AssetStyles.LeftSection>
              <AssetStyles.IconWrapper>
                <img src={`/currency/${asset.symbol}.svg`} alt="crypto" />
              </AssetStyles.IconWrapper>
              <AssetStyles.TransactionInfo>
                <AssetStyles.TransactionType>
                  {asset.symbol}
                </AssetStyles.TransactionType>
                <AssetStyles.TransactionDate style={{ gap: "1px" }}>
                  {/* ${FormatWithSubscriptZeros({ value: asset.info.price })} */}
                  <FormatWithSubscriptZeros value={asset.info.price} />
                  {Hr24Change({ value: asset.info.percent_change_24h })}
                </AssetStyles.TransactionDate>
              </AssetStyles.TransactionInfo>
            </AssetStyles.LeftSection>
            <AssetStyles.RightSection>
              <AssetStyles.CryptoAmount style={{ color: "#fff" }}>
                {/* {FormatWithSubscriptZeros({ value: parseFloat(asset.balance) })} */}
                <FormatWithSubscriptZeros value={parseFloat(asset.balance)} />
                &nbsp;
                {asset.symbol}
              </AssetStyles.CryptoAmount>
              <AssetStyles.FiatAmount>
                {/* {FormatWithSubscriptZeros({
                  value: parseFloat(asset.amountInUsd),
                })} */}
                <FormatWithSubscriptZeros
                  value={parseFloat(asset.amountInUsd)}
                />
                &nbsp; USD
              </AssetStyles.FiatAmount>
            </AssetStyles.RightSection>
          </AssetStyles.TransactionItem>
        ))}
      </Fade>
    </AssetStyles.TransactionsList>
  );
};

export default CryptoAssets;
