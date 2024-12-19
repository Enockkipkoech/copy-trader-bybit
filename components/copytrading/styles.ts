import styled from "styled-components";

export const CopyTradingContainer = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  height: "auto"
}));

export const CopyTradingFlexColumn = styled("div")(({}) => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  boxSizing: "border-box"
}));

export const CheckBoxContainer = styled.input`
  appearance: none;
  width: 1.15em;
  height: 1.15em;
  border: 0.15em solid #bac2cc;
  border-radius: 0.15em;
  background-color: inherit;
  margin: 0;
  cursor: pointer;

  /* :checked styles */
  &:checked {
    background-color: ${props => props.theme.colors.primary};
    border-color: ${props => props.theme.colors.primary};
  }

  /* :disabled styles */
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
