import styled from "styled-components";
interface INodatafound {
  style?: React.CSSProperties;
}

export const NoDataFoundWrapper = styled("div")<INodatafound>(
  ({ theme, style }) => {
    const { height, minHeight } = style || {};
    return {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      minHeight: minHeight || "calc(100vh - 300px)",
      height: height || "auto",
      background: "transparent",
      transition: "all 3s ease-in-out",

      img: {
        width: "50px",
        height: "50px",
      },
      svg: {
        width: "50px",
        height: "50px",
      },
      h3: {
        fontSize: "16px",
        color: `${theme.colors.text}50`,
        marginTop: "20px",
      },
      p: {
        fontSize: "14px",
        color: `${theme.colors.text}50`,
        marginTop: "10px",
      },
      button: {
        border: `1px solid ${theme.colors.text}50`,
        background: "transparent",
        padding: "6px 15px !important",
        borderRadius: "10px !important",
        width: "max-content",
        color: `${theme.colors.text}50`,
        cursor: "pointer",
        marginTop: "10px",

        "&:active": {
          transform: "scale(0.98)",
          background: `${theme.colors.text}10`,
        },
      },
    };
  }
);
