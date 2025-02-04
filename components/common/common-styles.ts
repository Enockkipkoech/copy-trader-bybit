/* eslint-disable @typescript-eslint/no-explicit-any */
import styled from "styled-components";

interface ButtonProps {
  $sx?: any;
}
/**
 * IconButtons is a button component with a circular background, hover effect and a scale effect on click
 * @param {ButtonProps} props use sx to pass styles
 * u can override the following properties: @param { width, height, borderRadius, backgroundColor}
 */
export const IconButtons = styled("button")<ButtonProps>(({ theme, $sx }) => {
  const { width, height, borderRadius, backgroundColor } = $sx || {};
  return {
    ...$sx,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: height ? height : "40px",
    width: width ? width : "40px",
    borderRadius: borderRadius ? borderRadius : "50%",
    backgroundColor: backgroundColor
      ? backgroundColor
      : theme.colors.fadedBackground,
    color: theme.colors.text,
    border: "none",
    transition: "all 0.3s ease-in-out",
    position: "relative",

    "&:before": {
      content: '""',
      position: "absolute",
      left: "50%",
      top: "50%",
      width: "100%",
      height: "100%",
      borderRadius: "inherit",
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      transform: "translate(-50%, -50%) scale(0)",
      transition: "transform 1s ease, opacity 1s ease",
      opacity: "0",
    },

    "&:active": {
      "&:before": {
        transform: "translate(-50%, -50%) scale(1)",
        opacity: "1",
        transition: "transform 0.1s ease, opacity 0.1s ease",
      },
      svg: {
        transform: "scale(0.95)",
      },
    },

    "@media (min-width: 600px)": {
      cursor: "pointer",
      "&:hover": {
        backgroundColor: "rgba(255, 255, 255, 0.15)",
      },
    },
  };
});

/**
 * A button component with a yellow background
 * @param {ButtonProps} props use sx to pass styles
 * @returns {JSX.Element}
 */
export const YellowButton = styled("button")<ButtonProps>(({ $sx }) => {
  const { width, height, fontWeight, fontSize } = $sx || {};
  return {
    ...$sx,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: height ? height : "52px",
    width: width ? width : "100%",
    borderRadius: "10px",
    backgroundColor: "#D6FC3E",
    color: "#000",
    border: "none",
    fontWeight: fontWeight ? fontWeight : 600,
    fontSize: fontSize ? fontSize : "16px",
    // transition: "backgroundColor 0.3s ease-in-out color 0.2s ease-in-out",
    position: "relative",

    "&:before": {
      content: '""',
      position: "absolute",
      left: "50%",
      top: "50%",
      width: "101%", // Start big so it grows to full size
      height: "101%",
      borderRadius: "inherit",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      transform: "translate(-50%, -50%) scale(0.99)",
      transition: "transform 1s ease, opacity 1s ease",
      opacity: "0",
      overflow: "hidden",
    },

    "&:active": {
      "&:before": {
        transform: "translate(-50%, -50%) scale(1.01)",
        opacity: "0.5",
        transition: "transform 0.1s ease, opacity 0.1s ease",
      },
      svg: {
        transform: "scale(0.95)",
      },
    },

    "@media (min-width: 600px)": {
      cursor: "pointer",
    },
    "&:hover": {
      backgroundColor: "#D6FC3E99",
    },

    "&:disabled": {
      cursor: "not-allowed",
      backgroundColor: "#D6FC3E99",
    },
  };
});

//outline button
export const OutlineButton = styled("button")<ButtonProps>(({ $sx }) => {
  const {
    display,
    width,
    height,
    fontWeight,
    fontSize,
    color,
    border,
    backgroundColor,
    hoverColor,
  } = $sx || {};
  return {
    ...$sx,
    display: display || "flex",
    justifyContent: "center",
    alignItems: "center",
    height: height ? height : "52px",
    width: width ? width : "100%",
    borderRadius: "10px",
    backgroundColor: backgroundColor || "transparent",
    color: color || "#D6FC3E",
    border: border || "1px solid #D6FC3E",
    fontWeight: fontWeight ? fontWeight : 600,
    fontSize: fontSize ? fontSize : "16px",
    // transition: "backgroundColor 0.3s ease-in-out color 0.2s ease-in-out",
    position: "relative",

    "&:before": {
      content: '""',
      position: "absolute",
      left: "50%",
      top: "50%",
      width: "101%", // Start big so it grows to full size
      height: "101%",
      borderRadius: "inherit",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      transform: "translate(-50%, -50%) scale(0.99)",
      transition: "transform 1s ease, opacity 1s ease",
      opacity: "0",
      overflow: "hidden",
    },

    "&:active": {
      "&:before": {
        transform: "translate(-50%, -50%) scale(1.01)",
        opacity: "0.5",
        transition: "transform 0.1s ease, opacity 0.1s ease",
      },
      svg: {
        transform: "scale(0.95)",
      },
    },

    "@media (min-width: 600px)": {
      cursor: "pointer",

      "&:hover": {
        backgroundColor: hoverColor || "#D6FC3E99",
      },
    },

    "&:disabled": {
      cursor: "not-allowed",
    },
  };
});

interface InputProps {
  $sx?: any;
  $isInputValid?: boolean;
}
/**
 * InputBox is a div component with input and icon
 * @param {InputProps} props use sx to pass styles
 * @returns {JSX.Element}
 * @usage
 * u can pass input and icon(img / svg) as children
 * </InputBox>
 */

export const InputBox = styled("div")<InputProps>(({ $sx, $isInputValid }) => {
  const { width, height, borderRadius, backgroundColor, fontSize } = $sx || {};
  return {
    ...$sx,
    display: "flex",
    flexDirection: "row",
    width: width || "100%", // Fallback for width
    height: height || "52px", // Fallback for height
    borderRadius: borderRadius || "10px", // Fallback for borderRadius
    backgroundColor: backgroundColor || "#222E34", // Fallback for backgroundColor
    color: "#fff",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    gap: "10px",

    // Border style for focus-within and validation
    border: `1px solid ${$isInputValid === false ? "red" : "transparent"}`,

    "::placeholder": {
      color: "#fff",
    },
    "&:focus-within": {
      border: `1px solid ${$isInputValid ? "#D6FC3E" : "red"}`, // Dynamically update based on validation
    },
    input: {
      outline: "none",
      border: "none",
      width: "100%",
      height: "100%",
      backgroundColor: "transparent",
      color: "#fff",
      fontSize: fontSize ? fontSize : "16px",
    },
    svg: {
      width: "24px",
      height: "24px",
    },
    img: {
      width: "24px",
      height: "24px",
    },

    ".icon": {
      cursor: "pointer",
      "&:active": {
        padding: "2px",
        transform: "scale(0.95)",
        background: "rgba(0, 0, 0, 0.2)",
      },
    },
  };
});
