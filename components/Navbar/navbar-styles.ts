import styled from "styled-components";

export const NavbarWrapper = styled("header")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  height: "60px",
  width: "100%",
  padding: "0 5%",
  top: 0,
  backgroundColor: theme.colors.background,

  ".back_button": {
    display: "flex",
  },
  ".right_side": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "5px",
  },
}));

export const IconButtons = styled("button")(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "40px",
  width: "40px",
  borderRadius: "50%",
  backgroundColor: theme.colors.fadedBackground,
  color: theme.colors.text,
  border: "none",
  transition: "all 0.3s ease-in-out",

  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },

  "&:active": {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    svg: {
      transform: "scale(0.9)",
    },
  },

  "@media (min-width: 600px)": {
    cursor: "pointer",
  },
}));
