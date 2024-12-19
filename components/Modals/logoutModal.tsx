import React from "react";
import styled from "styled-components";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background-color: #222e34;
  border-radius: 16px;
    width: 345px;
  padding: 20px;
  //   margin: 0 16px;
  gap: 16px;
  display: flex;
  flex-direction: column;
`;

const ModalTitle = styled.h2`
  color: #bac2cc;
  font-family: "DM Sans";
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;

const ModalText = styled.p`
  color: #bac2cc;
  font-family: "DM Sans";
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 16px;
`;

const Button = styled.button`
  flex: 1;
  padding: 12px 24px;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
`;

const CancelButton = styled(Button)`
  background-color: #3d4d35;
  color: #d6fc3e;

  text-align: center;
  font-family: "DM Sans";
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  border-radius: 10px;
  pointer: cursor;

  &:hover {
    background-color: #3d4d35;
  }
`;

const LogoutButton = styled(Button)`
  background-color: #d6fc3e;
  color: #131316;
  text-align: center;
  font-family: "DM Sans";
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  border-radius: 10px;
  pointer: cursor;

  &:hover {
    background-color: #d6fc3e;
  }
`;

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({
  isOpen,
  onClose,
  onLogout,
}) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <ModalTitle>Logout</ModalTitle>
        <ModalText>
          Your are about to log out from the app. Are you sure you want to
          leave?
        </ModalText>
        <ButtonContainer>
          <CancelButton onClick={onClose}>Cancel</CancelButton>
          <LogoutButton onClick={onLogout}>Logout</LogoutButton>
        </ButtonContainer>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default LogoutModal;
