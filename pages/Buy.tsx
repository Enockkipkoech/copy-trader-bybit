import BuySellModal from "@/components/Modals/BuySellModal";
import React from "react";

const Buy = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <BuySellModal
        onClose={() => {}}
        onConfirm={() => {}}
        fee={0.0001}
        rate="1 USDT = 1.06 USD"
        imgSrcFrom="/bnb.svg"
        imgSrcTo="/usdt.svg"
        tokenFrom="USDC"
        tokenTo="USDT"
        amountTo={100}
        amountFrom={100}
      />
    </div>
  );
};

export default Buy;
