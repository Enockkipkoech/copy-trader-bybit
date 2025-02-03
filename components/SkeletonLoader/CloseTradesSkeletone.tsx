import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { OngoingTradesContainer } from "../MyTrades/styles";
import { useTheme } from "styled-components";

const ClosedTradeSkeleton = () => {
  const theme = useTheme();
  return (
    <SkeletonTheme
      baseColor={theme.colors.background}
      highlightColor={theme.colors.fadedBackground}
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <OngoingTradesContainer key={index}>
          <div
            role="button"
            className="trader_details"
            style={{ flexDirection: "column" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "20px",
                width: "100%",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <Skeleton
                  circle={true}
                  width={50}
                  height={50}
                  style={{ zIndex: 1 }}
                />
                <Skeleton
                  className="name"
                  width={100}
                  height={10}
                  style={{ zIndex: 1, borderRadius: "1.5rem" }}
                />
              </div>

              <div
                style={{ display: "flex", flexDirection: "row", gap: "10px" }}
              >
                <Skeleton
                  className="name"
                  width={40}
                  height={10}
                  style={{ zIndex: 1, borderRadius: "1.5rem" }}
                />
                <Skeleton
                  className="name"
                  width={50}
                  height={10}
                  style={{ zIndex: 1, borderRadius: "1.5rem" }}
                />
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "20px",
                  justifyContent: "center",
                }}
              >
                <Skeleton
                  className="bio"
                  width={100}
                  height={10}
                  style={{ zIndex: 1, borderRadius: "1.5rem" }}
                />
                <Skeleton
                  className="bio"
                  width={50}
                  height={10}
                  style={{ zIndex: 1, borderRadius: "1.5rem" }}
                />
              </div>

              <Skeleton
                className="bio"
                width={70}
                height={10}
                style={{ zIndex: 1, borderRadius: "1.5rem" }}
              />
            </div>
          </div>
        </OngoingTradesContainer>
      ))}
    </SkeletonTheme>
  );
};

export default ClosedTradeSkeleton;
