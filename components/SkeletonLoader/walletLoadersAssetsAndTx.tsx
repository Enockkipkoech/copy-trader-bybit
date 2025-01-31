import React from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import styled, { useTheme } from "styled-components";

interface IWalletLoaderProps {
  isAssets?: boolean;
}
const WalletLoadersAssetsAndTx = ({ isAssets }: IWalletLoaderProps) => {
  const theme = useTheme();
  return (
    <SkeletonTheme
      baseColor={theme.colors.background}
      highlightColor={theme.colors.fadedBackground}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {Array.from({ length: 4 }).map((_, index) => (
          <WalletLoader key={index}>
            <div
              style={{
                display: "flex",
                height: "70px",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <Skeleton
                circle={true}
                width={30}
                height={30}
                style={{ zIndex: 1 }}
              />
              <div className="flex-column">
                <Skeleton width={150} height={10} style={{ zIndex: 1 }} />
                <Skeleton width={100} height={10} style={{ zIndex: 1 }} />
              </div>
            </div>

            <div className="flex-column">
              {Array.from({ length: isAssets ? 2 : 1 }).map((_, index) => (
                <Skeleton
                  key={index}
                  width={60}
                  height={10}
                  style={{ zIndex: 1 }}
                />
              ))}
            </div>
          </WalletLoader>
        ))}
      </div>
    </SkeletonTheme>
  );
};

export default WalletLoadersAssetsAndTx;

const WalletLoader = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  backgroundColor: theme.colors.secondaryBackground,
  borderRadius: "10px",
  padding: "0 15px",

  ".flex-column": {
    display: "flex",
    flexDirection: "column",
  },
}));
