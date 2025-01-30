import styled from "styled-components";

export const MyTradesContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  position: relative;
  width: 100%;
  height: auto;
  h1 {
    font-size: 20px;
    font-weight: 700;
    line-height: 26px;
    text-align: left;
    text-decoration-skip-ink: none;
  }
`;

//ongoing trades
export const OngoingTradesContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  minHeight: "100px",
  backgroundColor: theme.colors.secondaryBackground,
  padding: "20px",
  borderRadius: "20px",

  ".trader_details": {
    display: "flex",
    flexDirection: "row",
    gap: "10px",
    width: "100%",

    //avatar
    img: {
      width: "52px",
      height: "52px",
      borderRadius: "50%",
      backgroundColor: "#fff",
    },

    ".name_bio": {
      display: "flex",
      flexDirection: "column",
      gap: "2px",
      justifyContent: "center",
      alignItems: "flex-start",

      ".name": {
        fontSize: "14px",
        fontWeight: 500,
        lineHeight: "20px",
        color: "#fff",
        "@media (min-width: 600px)": {
          cursor: "pointer",
        },
        "&:active": {
          transform: "scale(0.98)",
        },
      },

      ".bio": {
        fontSize: "12px",
        fontWeight: 400,
        lineHeight: "15px",
        color: "#ffffff99",
      },
    },
  },
}));
export const ChartHeader = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  padding: "40px 30px 10px 30px",
  borderRadius: "20px 20px 0 0",
  backgroundColor: theme.chart.background,
  marginTop: "25px",

  label: {
    display: "flex",
    flexDirection: "row",
    gap: "5px",
    alignItems: "center",
    justifyContent: "center",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: 400,
    padding: "5px 10px",
    borderRadius: "1.2rem",
    backgroundColor: "#1F2C33",

    img: {
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      // background: "#ffffff99",
    },

    ".usdt": {
      color: "#ffffff80",
    },

    ".overlapping_icons": {
      display: "flex",
      position: "relative",

      ".icon-1": {
        position: "absolute",
        left: "-5px",
        top: "-12px",
      },
      ".icon-2": {
        position: "absolute",
        left: "8px",
        top: "-10px",
      },
    },
  },

  ".label": {
    display: "flex",
    flexDirection: "row",
    padding: "10px 20px",
    borderRadius: "50px",
    backgroundColor: "#1F2C33",
  },
}));

export const ChartContainer = styled("div")(() => ({
  width: "100%",
  height: "300px",
  borderRadius: "10px",

  ".skeleton_loader": {
    width: "100%",
    height: "100%",
    borderRadius: "10px",
  },
  ".tv-lightweight-charts": {
    borderRadius: " 0 0 20px 20px",
  },
}));

export const MyTradeDetailsContainer = styled("div")(({}) => ({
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
    color: "#FFFFFF",
  },
  ".pnl-text": {
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: "20.8px",
    color: "#FFFFFF",
  },
  ".title": {
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "18.2px",
    color: "#FFFFFF",
  },
  ".value": {
    fontSize: "10px",
    fontWeight: 500,
    lineHeight: "20px",
    color: "#63707D",
    textAlign: "left",
  },
}));

export const MyTradeDetailsFlex = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "row",
  width: "100%",
  justifyContent: "space-between",
  alignItems: "center",
}));
export const MyTradeDetailsFlexColumn = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "10px",
}));
