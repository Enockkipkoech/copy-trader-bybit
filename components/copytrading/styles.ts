import styled from "styled-components";

export const MyTradeDetailsContainer = styled("div")(({ theme }) => ({
  display: "flex",
  gap: "16px",
  flexDirection: "column",
  width: "100%",
  padding: "19px 20px",
  minHeight: "130px",
  background: "#29363D",
  borderRadius: "16px",
  ".pnl": {
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "18.2px",
    color: "#FFFFFF"
  },
  ".pnl-text": {
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "20.8px",
    color: "#FFFFFF"
  },
  ".title": {
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "18.2px",
    color: "#FFFFFF"
  },
  ".value": {
    fontSize: "10px",
    fontWeight: 500,
    lineHeight: "20px",
    color: "#63707D",
    textAlign: "left"
  }
}));

export const MyTradeDetaiFlex = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  width: "100%",
  justifyContent: "space-between",
  alignItems: "center"
}));
export const MyTradeDetaiFlexColumn = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "10px"
}));
