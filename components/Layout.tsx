// components/Layout/index.tsx
import React from "react";
import styled from "styled-components";
import Navbar from "./Navbar";
import Footer from "./Footer";

const MainWrapper = styled("main")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "calc(100vh - 130px)",
  width: "100vw",
  padding: "20px 1.5rem 50px 1.5rem",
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

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Navbar />
      <MainWrapper>{children}</MainWrapper>
      <Footer />
    </>
  );
};

export default Layout;
