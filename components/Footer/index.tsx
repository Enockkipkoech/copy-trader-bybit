import React, { useEffect, useState } from "react";
import { FooterWrapper } from "./footer-styles";
import { MyTradesIcon, WalletIcon } from "./icons";
import { useRouter } from "next/router";

const Footer = () => {
  const router = useRouter();
  const [activePath, setActivePath] = useState("");

  useEffect(() => {
    // Update activePath based on the current route
    setActivePath(router.pathname);
  }, [router.pathname]);

  const isActive = (path: string) => activePath === path;

  return (
    <FooterWrapper>
      <div
        className={`icon ${isActive("/my-trades") ? "active" : ""}`}
        onClick={() => router.push("/my-trades")}
      >
        <MyTradesIcon fillColor={isActive("/my-trades") ? "#D6FC3E" : ""} />
        <span>My Trades</span>
      </div>

      <div className="logo" onClick={() => router.push("/copytrading")}>
        <img src="/logo.svg" alt="logo" />
      </div>

      <div
        className={`icon ${isActive("/wallet") ? "active" : ""}`}
        onClick={() => router.push("/wallet")}
      >
        <WalletIcon fillColor={isActive("/wallet") ? "#D6FC3E" : ""} />
        <span>Wallet</span>
      </div>
    </FooterWrapper>
  );
};

export default Footer;
