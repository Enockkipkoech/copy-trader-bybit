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
  zIndex: 9999,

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
