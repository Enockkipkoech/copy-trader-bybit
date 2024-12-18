import styled from "styled-components";

export const MyTradesModalWrapper = styled("div")(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  zIndex: 999
}));

export const MyTradesModalContainer = styled("div")(({ theme }) => ({
  position: "fixed",
  background: "#18181C",
  borderRadius: "16px",
  top: "40%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  maxWidth: "360px",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  zIndex: 1000,
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.25)"
}));

export const SharePnlWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  // height: "464px",
  background: "#222E34",
  borderRadius: "18px",
  flexDirection: "column",
  padding: "26px 17px",
  gap: "12px",
  ".title": {
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "21px",
    color: "#FFFFFF",
    textAlign: "start",
    width: "100%"
  }
}));

export const ImageContainter = styled("div")(({ theme }) => ({
  display: "flex",
  width: "100%",
  height: "auto",
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    borderRadius: "16px"
  }
}));
