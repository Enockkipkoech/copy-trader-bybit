import styled from "styled-components";

export const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(27, 38, 44, 0.97);
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  z-index: 10;

  @media (max-width: 600px) {
    padding: 0 16px;
    // width: 400px;
  }
`;

export const ModalContent = styled.div`
  background: rgba(34, 46, 52, 1);
  border-radius: 16px;
  padding: 16px;
  max-width: 345px;
  width: 100%;
  margin: 0 auto;
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;
`;

export const Label = styled.label`
  display: block;
  color: #ffffff;
  font-family: DM Sans;
  font-size: 12px;
  font-weight: 500;
  line-height: 15.62px;
  text-align: left;
  margin-bottom: 8px;
`;

export const Input = styled.input<{ $isInputValid?: boolean }>`
  width: 100%;
  padding: 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid
    ${({ $isInputValid }) =>
      $isInputValid === false
        ? "#FF0000"
        : "transparent"}; /* Red border only when explicitly invalid */
  border-radius: 12px;

  color: #ffffff;
  font-size: 16px;
  font-family: "DM Sans", sans-serif;
  line-height: 24px;
  outline: none;

  &:focus {
    border: 1px solid
      ${({ $isInputValid = true }) =>
        $isInputValid
          ? "#D6FC3E" 
          : "#FF0000"}; /* Red border when invalid */ 
    box-shadow: none;
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.2);
  }

  &[type="number"] {
    -moz-appearance: textfield; /* For Firefox */

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none; /* For Chrome */
      margin: 0;
    }
  }
`;
