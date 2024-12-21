import styled from "styled-components";

export const AlertModalWrapper = styled.div(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: "50%",
  transform: "translateX(-50%)",
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "14px",
  zIndex: 10000,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  backdropFilter: "blur(1.5px)",

  "@media (min-width: 600px)": {
    width: "400px",
  },

  img: {
    width: "80px",
    height: "80px",
  },

  article: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    textAlign: "center",
    gap: "5px",
    marginTop: "20px",
  },

  h2: {
    fontSize: "16px",
    lineHeight: "24px",
    color: theme.colors.text,
  },

  p: {
    fontSize: "12px",
    lineHeight: "16px",
    color: theme.colors.text,
  },

  ".inner_modal": {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    minHeight: "200px",
    padding: "20px",
    backgroundColor: theme.mode === "dark" ? "#28363D" : "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },

  ".cancel_btn": {
    position: "absolute",
    top: "10px",
    right: "10px",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    backgroundColor: "transparent",
    border: "none",
    color: theme.colors.text,
    cursor: "pointer",
    userSelect: "none",
    transition: "background-color 0.3s ease, transform 0.2s ease",

    svg: {
      width: "25px",
      height: "25px",
    },

    "&:hover": {
      backgroundColor: `${theme.colors.primary}20`,
    },

    "&:active": {
      backgroundColor: `${theme.colors.primary}30`,
      transform: "scale(0.95)",
    },

    "@media (hover: none) and (pointer: coarse)": {
      cursor: "default",
      "&:hover": {
        backgroundColor: "transparent", // Disable hover effect for touch devices
      },
      "&:active": {
        backgroundColor: `${theme.colors.primary}30`,
        transform: "scale(0.95)", // Retain active state feedback for touch interactions
      },
    },
  },
}));
