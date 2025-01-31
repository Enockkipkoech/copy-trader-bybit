import React from "react";
import styled from "styled-components";
const FooterWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  font-size: 0.8rem;
  color: #b5b5b5;
`;
const FooterLink = styled.a`
  color: #63707d;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;
const FooterCopyRight = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  font-size: 0.8rem;
  color: #63707d;
`;

function Footer() {
  return (
    <FooterWrapper>
      <FooterCopyRight>@{new Date().getFullYear()} DollarsApp </FooterCopyRight>
      <FooterLink href="/policy/privacy">Privacy</FooterLink>
      <FooterLink href="/policy/cookie">Cookies</FooterLink>
      <FooterLink href="/policy/terms">Terms</FooterLink>
    </FooterWrapper>
  );
}

export default Footer;
