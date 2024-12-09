import { MainWrapper } from "@/styles/common";
import React from "react";
import Navbar from "../navbar";
import Footer from "../footer";

interface DefaultLayoutProps {
  children: React.ReactNode;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  //TODO: Implement layout with header, footer, and main content
  return (
    <div>
      <Navbar />
      <MainWrapper>{children}</MainWrapper>
      <Footer />
    </div>
  );
};

export default DefaultLayout;


