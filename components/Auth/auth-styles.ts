import styled from "styled-components";

export const AuthWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100vw",
  height: "100vh",
  padding: "20px",
  background: theme.colors.background,
  color: theme.colors.text,
  fontFamily: "Inter",
  alignItems: "center",
  ".back_button": {
    display: "flex",
    width: "100%",
    justifyContent: "flex-start",
  },
  form: {
    width: "100%",
  },

  "@media (min-width: 600px)": {
    width: "400px",
  },
}));

export const TypoGetStarted = styled("h1")(({ theme }) => ({
  color: theme.colors.text,
  fontFamily: "Inter",
  fontSize: "28px",
  fontStyle: "normal",
  fontWeight: "600",
  lineHeight: "110%" /* 30.8px */,
  letterSpacing: "-0.21px",
  margin: "60px 0 120px 0",
  position: "relative",

  "&:after": {
    position: "absolute",
    content: "''",
    display: "block",
    width: "56px",
    height: "56px",
    marginTop: "22px",
    right: "30px",
    backgroundImage: "url('/star-img.svg')",
  },
}));
