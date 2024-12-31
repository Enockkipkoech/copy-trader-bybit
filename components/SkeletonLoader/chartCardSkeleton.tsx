import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { ChartContainer, OngoingTradesContainer } from "../MyTrades/styles";
import { useTheme } from "styled-components";

const ChartCardSkeleton = () => {
  const theme = useTheme();
  return (
    <SkeletonTheme
      baseColor={theme.colors.background}
      highlightColor={theme.colors.fadedBackground}
    >
      <OngoingTradesContainer>
        <div>
          <div role="button" className="trader_details">
            <Skeleton
              circle={true}
              width={50}
              height={50}
              style={{ zIndex: 1 }}
            />
            <article className="name_bio">
              <Skeleton
                className="name"
                width={200}
                height={10}
                style={{ zIndex: 1 }}
              />
              <Skeleton
                className="bio"
                width={100}
                height={10}
                style={{ zIndex: 1 }}
              />
            </article>
          </div>
        </div>
        <ChartContainer style={{ marginTop: "20px", height: "400px" }}>
          <Skeleton className="skeleton_loader" style={{ zIndex: 1 }} />
        </ChartContainer>
      </OngoingTradesContainer>
    </SkeletonTheme>
  );
};

export default ChartCardSkeleton;
