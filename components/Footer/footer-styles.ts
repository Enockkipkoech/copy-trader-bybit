import styled from "styled-components";

export const FooterWrapper = styled("footer")(({ theme }) => ({
  position: "relative",
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 5%",
  height: "70px",
  width: "100%",
  backgroundColor: theme.colors.fadedBackground,
  borderTop:
    theme.mode === "dark" ? "1.5px solid #3A4D57" : "1px solid #000000",

  ".logo": {
    position: "absolute",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "79px",
    height: "79px",
    borderRadius: "50%",
    backgroundColor: "#1F2C33",
    left: "50%",
    transform: "translateX(-50%)",
    bottom: 0,
    transition: "all 0.3s ease-in-out",

    img: {
      width: "100%",
      height: "100%",
    },

    "&:active img": {
      transform: "scale(0.9)",
    },

    "@media (min-width: 600px)": {
      cursor: "pointer",
    },
  },

  ".icon": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "5px",
    minWidth: "55px",
    height: "55px",
    borderRadius: "20%",
    padding: "5px",
    outline: "none",
    transition: "all 0.3s ease-in-out",

    span: {
      fontFamily: "DM Sans",
      fontSize: "10px",
      color: theme.colors.text,
      fontWeight: 600,
    },

    "&:active": {
      backgroundColor: "rgba(255, 255, 255, 0.08)",

      svg: {
        transform: "scale(0.9)",
      },
    },

    "&.active": {
      span: {
        color: "#D6FC3E",
      },
    },

    "@media (min-width: 600px)": {
      cursor: "pointer",

      "&:active": {
        backgroundColor: "rgba(255, 255, 255, 0.01) !important",
      },

      "&:hover": {
        backgroundColor: theme.colors.fadedBackground,

        span: {
          color: theme.colors.primary,
        },
      },
    },
  },
}));
