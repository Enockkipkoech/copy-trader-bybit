// components/Layout/index.tsx
import React from "react";
import styled from "styled-components";
import { useRouter } from "next/router";
import Navbar from "./Navbar";
import Footer from "./Footer";

const MainWrapper = styled("main")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  minHeight: "calc(100vh - 130px)",
  width: "100vw",
  padding: "20px auto 0 auto",
  top: "60px",
  backgroundColor: theme.colors.background,

  "@media (min-width: 600px)": {
    width: "400px",
  },
}));

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const router = useRouter();
  const isLandingPage = router.pathname === "/auth";

  return (
    <>
      {!isLandingPage && <Navbar />}
      <MainWrapper>{children}</MainWrapper>
      {!isLandingPage && <Footer />}
    </>
  );
};

export default Layout;
