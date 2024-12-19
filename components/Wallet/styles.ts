// components/Wallet/styles.ts
import styled from "styled-components";

export const PageContainer = styled.div`
  // min-height: 100dvh;
  width: 100%;
  background: #1b262c;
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
  background: #1b262c;
  position: relative;
  display: flex;
  flex-direction: column;
  gap:20px;

  // @supports not (height: 100dvh) {
  //   height: 100vh;
  // }

  @media (min-width: 481px) {
    height: 100%;
    max-height: 844px; // Common mobile height
    border-radius: 20px;
    // box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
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
  margin-bottom: 60px;

`;

export const BalanceLabel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight:400;
  margin-bottom: 8px;
  font-family: Inter;

`;

export const BalanceAmount = styled.div`
  font-size: 40px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 48px;
  line-height:52px
  font-family: Inter;

`;

export const BalanceChange = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-top: -40px;
  margin-bottom: 40px;
  font-family: Inter;
  font-size: 16px;
  font-weight: 500;

  .percentage {
    color:  #02C173;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 24px;
    width: 24px;
  }

  .text {
    font-family: DM Sans;
font-size: 16px;
font-weight: 400;
line-height: 20.83px;
letter-spacing: 0.01em;
text-align: center;
text-underline-position: from-font;
text-decoration-skip-ink: none;
color: rgba(255, 255, 255, 0.6);


  }
`;

export const PercentageWrapper = styled.span<{ isPositive: boolean }>`
  display: flex;
  align-items: center;
  gap: 2px;
  color: ${props => props.isPositive ? '#00B087' : '#FF6B6B'};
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
  color: #ffffff;
  cursor: pointer;
`;

export const IconCircle = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
`;

export const ActionLabel = styled.span`
 font-family: Poppins;
font-size: 14px;
font-weight: 400;
line-height: 21px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;

`;
