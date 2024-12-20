import styled from 'styled-components';

export const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(27, 38, 44, 0.97);
  display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  z-index: 10000;
`;

export const ModalContent = styled.div`
  background: rgba(34, 46, 52, 1);
  border-radius: 24px;
  padding: 16px;
  max-width: 345px;
  width: 100%;
  margin: 0 auto;

  @media (min-width: 600px) {
      max-width: 410px;

  }
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;
`;

export const Label = styled.label`
  display: block;
  color: #BAC2CC;
  font-family: DM Sans;
font-size: 12px;
font-weight: 400;
line-height: 15.62px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;

  margin-bottom: 8px;
  
`;

export const Input = styled.input`
  width: 100%;
  padding: 16px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 12px;
  color: #BAC2CC;
  font-size: 16px;
  font-family: DM Sans;
  line-height:24px
  outline: none;
  &:focus {
    outline: none;
    border: none;
    box-shadow: none;
  }
  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
    &[type="number"] {
    -moz-appearance: textfield; /* Firefox */
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
    }
  }
`;

export const ContinueButton = styled.button`
  width: 100%;
  padding: 16px;
  background: #D6FC3E;
  border: none;
  border-radius: 12px;
  color: #000000;
  font-size: 16px;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  cursor: pointer;
  margin-top: 12px;
`;