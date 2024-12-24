import styled from "styled-components";

export const PageContainer = styled.div`
  width: 100%;
  background: #1b262c;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const Title = styled.h1`
  color: #ffffff;
  font-size: 32px;
  font-weight: 600;
  margin-top: 52px;
  margin-bottom: 32px;
  font-family: "Inter", sans-serif;
  text-align: center;
`;

export const SelectorWrapper = styled.div`
  width: 100%;
  background: #222e34;
  border-radius: 10px;
  z-index: 2;
`;

export const QRCodeWrapper = styled.div`
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const QRBorder = styled.div`
  background: #ffffff;
  border-radius: 24px;
  padding: 8px 8px 20px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-height: 311px;
  max-width: 250px;
  height: 100%;
  width: 100%;
`;

export const QRCodeContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    max-width: 100%;
    height: auto;
  }
`;

export const AddressBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background: #f8f8f8;
  border-radius: 100px;
  padding: 10px;
  width: 200px;
  border: 1px solid rgba(0, 0, 0, 1);
`;

export const Address = styled.span`
  color: #000000;
  font-size: 14px;
  font-family: "Inter", sans-serif;
`;

export const CopyButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  color: #000000;
  z-index: 2;

  &:active {
    transform: scale(0.9);
  }
`;

export const Warning = styled.div`
  display: flex;
  margin-top: 24px;
  padding: 0 24px;
  max-width: 300px;
  justify-content: center;
  p {
    color: rgba(164, 168, 171, 1);
    font-size: 12px;
    text-align: center;
    font-family: "Inter", sans-serif;
    font-weight: 500;
    line-height: 22px;
  }
`;
