import styled from "styled-components";

export const AuthWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100vw",
  height: "100vh",
  padding: "20px",
  background: theme.colors.background,
  color: theme.colors.text,
  fontFamily: theme.typography.fontFamily,

  "@media (min-width: 600px)": {
    width: "400px",
  },
}));
