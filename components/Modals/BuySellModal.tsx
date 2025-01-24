import React, { useState } from "react";
import styled from "styled-components";
import { YellowButton } from "../common/common-styles";
import { TokenIcon } from "../common/MyTradesContainer/styles";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";

const BuySellWrapper = styled("div")(({}) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(27, 38, 44, 0.98)",
  zIndex: 999,
}));

const BuySellModalContainer = styled("div")(({}) => ({
  position: "fixed",
  background: "#18181C",
  borderRadius: "16px",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  maxWidth: "360px",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  zIndex: 1000,
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.25)",
}));

const ContainerWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  background: theme.colors.modalBackground,
  borderRadius: "16px",
  flexDirection: "column",
  padding: "16px 10px",
  gap: "8px",
  ".title": {
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "normal",
    color: "#BAC2CC",
    textAlign: "start",
    width: "100%",
    fontFamily: "DM Sans",
  },
  ".items-flex": {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    alignItems: "center",
    padding: "5px 10px",
  },
  ".sub-title": {
    fontSize: "10px",
    fontWeight: 500,
    lineHeight: "normal",
    color: "#707A83",
    width: "100%",
    fontFamily: "Poppins",
  },
  ".currecncy-symbol": {
    fontSize: "14px",
    fontWeight: 700,
    lineHeight: "normal",
    color: "#BAC2CC",
    fontFamily: "DM Sans",
  },
  ".rate": {
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: "normal",
    color: "#FFF",
    fontFamily: "Inter",
  },
  ".flex-column": {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
  },
  ".currency": {
    fontSize: "12x",
    fontWeight: 400,
    lineHeight: "normal",
    color: "rgba(255, 255, 255, 0.50)",
    fontFamily: "Inter",
  },
}));

interface BuySellModalProps {
  fee: number;
  rate: number;
  onConfirm: () => Promise<void>;
  onClose: () => void;
  // isloading?: boolean;
  imgSrcFrom?: string;
  imgSrcTo?: string;
  tokenTo: string;
  tokenFrom: string;
  amountFrom: string;
  amountTo: string;
}

const BuySellModal = ({
  fee,
  rate,
  onConfirm,
  onClose,
  imgSrcFrom,
  imgSrcTo,
  tokenTo,
  tokenFrom,
  amountFrom,
  amountTo,
}: BuySellModalProps) => {
  const [isConfirming, setIsConfirming] = useState(false);

  const handleConfirm = async () => {
    if (isConfirming) return; // Prevent double clicks

    setIsConfirming(true);
    try {
      await onConfirm(); // Wait for confirmation
    } catch (error) {
      console.error("Error during confirmation:", error);
    } finally {
      setIsConfirming(false);
    }
  };
  return (
    <>
      <BuySellWrapper />
      <BuySellModalContainer>
        <ContainerWrapper>
          <span className="title">Confirm Order</span>
          <div className="items-flex">
            <span className="sub-title">From</span>
            <span
              className="sub-title"
              style={{
                textAlign: "end",
              }}
            >
              To
            </span>
          </div>
          <div className="items-flex">
            <div className="flex-column">
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <TokenIcon>
                  <img src={imgSrcFrom} alt="token" />
                </TokenIcon>
                <span className="token">{tokenFrom}</span>
              </div>
              <span className="currency">
                ${/* <FormatWithSubscriptZeros value={amountFrom || 0} /> */}
                {amountFrom}
              </span>
            </div>
            <div className="flex-column">
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <TokenIcon>
                  <img src={imgSrcTo} alt="token" />
                </TokenIcon>
                <span className="token">{tokenTo}</span>
              </div>
              <span
                className="currency"
                style={{
                  textAlign: "end",
                }}
              >
                {/* <FormatWithSubscriptZeros value={amountTo || 0} /> */}
                {amountTo}
              </span>
            </div>
          </div>

          <div className="items-flex">
            <span className="sub-title">Rate</span>
            <span
              className="rate"
              style={{
                textAlign: "end",
                width: "100%",
              }}
            >
              {rate.toFixed(4)}
            </span>
          </div>
          <div className="items-flex">
            <span className="sub-title">Fee</span>
            <span
              className="rate"
              style={{
                textAlign: "end",
                width: "100%",
              }}
            >
              <FormatWithSubscriptZeros value={fee || 0} /> USD
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              alignItems: "center",
              top: "10px",
              gap: "1.5rem",
            }}
          >
            <YellowButton
              onClick={onClose}
              disabled={isConfirming}
              style={{
                background: "#D6FC3E26",
                color: "#D6FC3E",
                opacity: isConfirming ? 0.5 : 1,
                cursor: isConfirming ? "not-allowed" : "pointer",
              }}
            >
              Cancel
            </YellowButton>
            <YellowButton
              onClick={handleConfirm}
              disabled={isConfirming}
              style={{
                opacity: isConfirming ? 0.5 : 1,
                cursor: isConfirming ? "not-allowed" : "pointer",
              }}
            >
              {isConfirming ? "Confirming..." : "Confirm"}
            </YellowButton>
          </div>
        </ContainerWrapper>
      </BuySellModalContainer>
    </>
  );
};

export default BuySellModal;
