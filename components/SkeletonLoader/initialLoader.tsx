import React from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import styled from "styled-components";
import { useTheme } from "styled-components";

const MainWrapper = styled("main")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100vh",
  width: "100vw",
  top: "0",
  backgroundColor: theme.colors.background,
  overflowX: "hidden",
  overflowY: "auto",
  gap: "20px",
  position: "relative",

  ".Navbar": {
    display: "flex",
    top: "0",
    width: "100%",
    height: "60px",
    backgroundColor: "rgba(255, 255, 255, 0.01)",
    borderRadius: "none",
    position: "absolute",
  },

  ".Footer": {
    display: "flex",
    bottom: "0",
    width: "100%",
    height: "70px",
    backgroundColor: "rgba(255, 255, 255, 0.01)",
    borderRadius: "none",
    position: "absolute",
  },

  ".Empty_box": {
    display: "flex",
    flexDirection: "column",
    width: "95%",
    height: "calc(100vh - 170px)",
    backgroundColor: "rgba(255, 255, 255, 0.01)",
    margin: "40px auto",
  },

  //hide the scrollbar
  "&::-webkit-scrollbar": {
    display: "none",
  },

  "@media (min-width: 600px)": {
    width: "400px",
  },
}));

const InitialLoader = () => {
  const theme = useTheme();
  return (
    <SkeletonTheme
      baseColor={theme.colors.background}
      highlightColor={theme.colors.fadedBackground}
    >
      <MainWrapper>
        <Skeleton className="Navbar" />
        <Skeleton className="Empty_box" />
        <Skeleton className="Footer" />
      </MainWrapper>
    </SkeletonTheme>
  );
};

export default InitialLoader;
