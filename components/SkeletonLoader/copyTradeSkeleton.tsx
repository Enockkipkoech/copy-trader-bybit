import React from "react";
import styled, { useTheme } from "styled-components";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

const CopyTradeSkeleton = () => {
  const theme = useTheme();

  const CopyWrapper = styled("div")(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    minWidth: "345px",
    width: "100%",
    minHeight: "498px",
    backgroundColor: theme.colors.secondaryBackground,
    padding: "18px",
    borderRadius: "24px",
    gap: "12px",
    position: "relative",
    top: "100px",
    //avatar
    img: {
      width: "52px",
      height: "52px",
      borderRadius: "50%",
      backgroundColor: "#fff"
    },
    ".flex-row": {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
      alignItems: "center"
    },
    ".align": {
      display: "flex",
      flexDirection: "row",
      gap: "15px",
      alignItems: "center"
    },
    ".flex-column": {
      display: "flex",
      flexDirection: "column",
      gap: "15px"
    },
    ".name": {
      fontFamily: "DM Sans",
      fontSize: "14px",
      fontWeight: 500,
      lineHeight: "20px",
      color: "#fff",
      "@media (min-width: 600px)": {
        cursor: "pointer"
      },
      "&:active": {
        transform: "scale(0.98)"
      }
    },
    ".profile": {
      fontFamily: "DM Sans",
      fontSize: "12px",
      fontWeight: 400,
      lineHeight: "15px",
      color: "#ffffff99",
      width: "100%",
      height: "60px"
    }
  }));

  return (
    <SkeletonTheme
      baseColor={theme.colors.background}
      highlightColor={theme.colors.fadedBackground}
    >
      <div
        style={{
          display: "flex",
          gap: "12px",
          width: "100%",
          height: "100vh"
          // padding: "0 24px",
          // alignItems: "center"
        }}
      >
        <CopyWrapper>
          <div className="flex-row">
            <div className="align">
              <Skeleton
                circle={true}
                width={50}
                height={50}
                style={{ zIndex: 1 }}
              />
              <div className="flex-column">
                <Skeleton
                  className="name"
                  width={100}
                  height={10}
                  style={{ zIndex: 1 }}
                />
                <Skeleton
                  className="name"
                  width={100}
                  height={10}
                  style={{ zIndex: 1 }}
                />
              </div>
              <Skeleton
                width={48}
                height={48}
                style={{ zIndex: 1, borderRadius: "16%" }}
              />
            </div>
          </div>
          <Skeleton height={60} style={{ zIndex: 1, width: "100%" }} />
          <Skeleton height={180} style={{ zIndex: 1, width: "100%" }} />
          <div className="flex-row" style={{ padding: "0 10px" }}>
            <Skeleton width={60} height={50} style={{ zIndex: 1 }} />
            <Skeleton width={59} height={50} style={{ zIndex: 1 }} />
            <Skeleton width={60} height={50} style={{ zIndex: 1 }} />
          </div>

          <Skeleton
            height={70}
            style={{ zIndex: 1, width: "100%", borderRadius: "8px" }}
          />
        </CopyWrapper>
      </div>
    </SkeletonTheme>
  );
};

export default CopyTradeSkeleton;
