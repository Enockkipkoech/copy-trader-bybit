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
  background-color: #1b262c;
  border-radius: 16px;
  width: 345px;
  padding: 24px;
  gap: 16px;
  display: flex;
  flex-direction: column;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
`;

const CancelButton = styled.button`
 background: #222e34;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: absolute;
  right: 24px;
  top: 24px;
`;

const ModalTitle = styled.h2`
  color: #fff;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Inter;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  margin-top: 15%;
`;

const LastUpdated = styled.p`
  color: #8b949e;
  font-family: "DM Sans";
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  margin-bottom: 16px;
`;

const ModalText = styled.p`
  color: #bac2cc;
  font-family: "DM Sans";
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 1.5;
  margin-bottom: 16px;
`;

const SectionTitle = styled.h3`
 color: #fff;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Inter;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
`;

interface CookieModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CookieModal: React.FC<CookieModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <CancelButton onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="#BAC2CC"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </CancelButton>
        <br />
        <ModalTitle>Cookie Policy</ModalTitle>
        <LastUpdated>Last Updated: January 16, 2025</LastUpdated>
        <ModalText>
          At Dollars App, we are committed to providing you with a seamless and secure experience 
          while using our platform. This Cookie Policy explains how we use cookies and similar 
          technologies to enhance your experience, provide personalized content, and analyze 
          usage on our website and mobile app.
        </ModalText>
        <ModalText>
          By using Dollars App, you agree to the use of cookies in accordance with this policy.
        </ModalText>

        <SectionTitle>1. What are cookies?</SectionTitle>
        <ModalText>
          We only ask for personal information when we truly need it to provide a service to you. 
          We collect it by fair and lawful means, with your knowledge and consent. We also let you know 
          why we&apos;re collecting it and how it will be used.
        </ModalText>

        <SectionTitle>2. How we use cookies</SectionTitle>
        <ModalText>
          We use cookies to improve the performance of the Dollars App and to provide you with an 
          optimized, tailored experience. Specifically, we use cookies to:
        </ModalText>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default CookieModal;