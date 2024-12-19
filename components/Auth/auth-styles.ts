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

  p: {
    fontFamily: "DM Sans",
    fontSize: "16px",
    fontStyle: "normal",
    fontWeight: 400,
    color: "#8B9199",
  },

  ".auth-resend-container": {
    marginTop: "24px",
    display: "flex",
    alignItems: "baseline",
  },

  ".resendBtnAstext": {
    fontFamily: "DM Sans",
    fontSize: "16px",
    fontStyle: "normal",
    color: theme.colors.primary,
    fontWeight: 600,
    userSelect: "none", // Prevent text selection
    "@media (min-width: 600px)": {
      cursor: "pointer",
    },
    "&:hover": {
      textDecoration: "underline",
    },
    "&:active": {
      color: `${theme.colors.primary}99`,
    },
  },
  ".enabled": {
    cursor: "pointer",
  },
  ".disabled": {
    cursor: "not-allowed",
    color: `${theme.colors.primary}99`,
    textDecoration: "none !important",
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
  lineHeight: "110%",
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

export const OtpWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
}));

export const OtpInputBox = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  width: "100%",
  height: "52px",
  justifyContent: "space-between",

  input: {
    textAlign: "center",
    caretColor: "transparent",
    lineHeight: "52px", // Center the text vertically
    width: "52px",
    height: "100%",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#222E34",
    color: theme.colors.text,
    fontSize: "16px",
    fontFamily: "Inter",
    fontWeight: 600,
    "&:focus": {
      outline: "none",
      border: `1px solid ${theme.colors.primary}`,
    },
    //styles to remove the spinner buttons
    "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
      "-webkit-appearance": "none",
      margin: 0,
    },
    "&": {
      "-moz-appearance": "textfield",
    },
  },
}));
