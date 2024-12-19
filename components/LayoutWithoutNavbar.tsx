import React from "react";
import styled from "styled-components";
import Footer from "./Footer";

const MainWrapper = styled("main")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "calc(100vh - 70px)",
  width: "100vw",
  padding: "20px 5% 100px 5%",
  top: "60px",
  backgroundColor: theme.colors.background,
  overflowX: "hidden",
  overflowY: "auto",

  //hide the scrollbar
  "&::-webkit-scrollbar": {
    display: "none",
  },

  "@media (min-width: 600px)": {
    width: "400px",
  },
}));

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutWithoutNavbar = ({ children }: LayoutProps) => {
  return (
    <>
      <MainWrapper>{children}</MainWrapper>
      <Footer />
    </>
  );
};

export default LayoutWithoutNavbar;
