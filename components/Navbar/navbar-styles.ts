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

export const NotificationBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: yellow;
  color: black;
  font-size: 12px;
  font-weight: bold;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
