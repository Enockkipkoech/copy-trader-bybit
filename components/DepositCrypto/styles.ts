import styled from "styled-components";

export const PageContainer = styled.div`
 // min-height: 100dvh;
  width: 100%;
  background: #1b262c;
  display: flex;
   flex-direction: column;
  justify-content: center;
  align-items: center;

  // @supports not (height: 100dvh) {
  //   min-height: 100vh;
  // }
`;


export const Title = styled.h1`
  color: #FFFFFF;
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 32px;
  font-family: 'Inter', sans-serif;
  text-align: center;
`;

export const SelectorWrapper = styled.div`
  width: 100%;
  // padding: 0 16px;
  background: #222E34;
  border-radius:10px;

`;

export const QRCodeWrapper = styled.div`
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  
`;

export const QRBorder = styled.div`
  background: #FFFFFF;
  border-radius: 24px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const QRCode = styled.img`
  width: 240px;
  height: 240px;
`;

export const AddressBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #F8F8F8;
  border-radius: 100px;
  padding: 10px 20px;
  margin-top: 20px;
  width: 240px;
`;

export const Address = styled.span`
  color: #000000;
  font-size: 14px;
  font-family: 'Inter', sans-serif;
`;

export const CopyButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  color: #000000;
`;

export const Warning = styled.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  text-align: center;
  margin-top: 24px;
  font-family: 'Inter', sans-serif;
  line-height: 1.5;
  padding: 0 24px;
  max-width: 300px;
`;