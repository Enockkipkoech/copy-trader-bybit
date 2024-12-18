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
        fontFamily: "DM Sans",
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
        fontFamily: "DM Sans",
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
    padding: "10px 20px",
    borderRadius: "50px",
    backgroundColor: "#1F2C33",

    img: {
      width: "20px",
      height: "20px",
    },
  },
}));

export const ChartContainer = styled("div")(() => ({
  width: "100%",
  height: "300px",
  borderRadius: "10px",

  ".tv-lightweight-charts": {
    borderRadius: " 0 0 20px 20px",
  },
}));
