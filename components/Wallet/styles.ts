// components/Wallet/styles.ts
import styled from 'styled-components';

export const PageContainer = styled.div`
  // min-height: 100dvh;
  width: 100%;
  background: #1B262C;
  display: flex;
  justify-content: center;
  align-items: center;
  
  // @supports not (height: 100dvh) {
  //   min-height: 100vh;
  // }
`;

export const WalletContainer = styled.div`
  width: 100%;
  // height: 100dvh;
  max-width: 480px;  // Common mobile breakpoint
  background: #1B262C;
  position: relative;
  display: flex;
  flex-direction: column;
  
  // @supports not (height: 100dvh) {
  //   height: 100vh;
  // }

  @media (min-width: 481px) {
    height: 100%;
    max-height: 844px;  // Common mobile height
    border-radius: 20px;
    margin: 20px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
  }
`;

export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  margin-top: 4px;
`;

export const IconButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
`;

export const HeaderRight = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const BalanceSection = styled.div`
  text-align: center;
  margin-top: 60px;
`;

export const BalanceLabel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 16px;
  margin-bottom: 8px;
`;

export const BalanceAmount = styled.div`
  font-size: 48px;
  font-weight: 700;
  color: #FFFFFF;
  margin-bottom: 48px;
`;

export const ActionButtons = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 24px;
  margin-top: 40px;
`;

export const ActionButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: #FFFFFF;
  cursor: pointer;
`;

export const IconCircle = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
`;

export const ActionLabel = styled.span`
  font-size: 14px;
  color: #FFFFFF;
`;