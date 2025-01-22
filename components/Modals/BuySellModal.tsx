import React from "react";
import styled from "styled-components";

const BuySellWrapper = styled("div")(({}) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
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
  padding: "16px 17px",
  gap: "8px",
  ".title": {
    fontSize: "14px",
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
    padding: "10px 10px",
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
}));

const BuySellModal = () => {
  return (
    <>
      <BuySellWrapper />
      <BuySellModalContainer>
        <ContainerWrapper></ContainerWrapper>
      </BuySellModalContainer>
    </>
  );
};

export default BuySellModal;
