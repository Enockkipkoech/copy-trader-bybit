import styled from "styled-components";

export const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(27, 38, 44, 0.9);
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  z-index: 10000;
  backdrop-filter: blur(4px)
  width: 100%;

  @media (min-width: 600px) {
    width: 400px;
    left: 50%;
    transform: translateX(-50%);
  }

`;

export const ModalContent = styled.div`
  background: rgba(34, 46, 52, 1);
  border-radius: 24px;
  padding: 16px;
  max-width: 345px;
  width: 100%;
  margin: 0 auto;
`;

export const OptionButton = styled.button`
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  cursor: pointer;
  &:last-child {
    margin-bottom: 0;
  }
`;

export const OptionText = styled.span`
  color: #ffffff;
  font-family: DM Sans;
  font-size: 14px;
  font-weight: 700;
  line-height: 18.23px;
  letter-spacing: -0.07999999821186066px;
  text-align: center;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
`;

export const SelectText = styled.div`
  color: rgba(87, 91, 102, 1);
  font-family: DM Sans;
  font-size: 16px;
  font-weight: 500;
  line-height: 15.62px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  display: flex;
  align-items: center;
  gap: 3px;
`;
