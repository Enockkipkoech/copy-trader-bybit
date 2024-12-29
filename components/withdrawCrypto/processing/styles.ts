import styled from "styled-components";
import { BsCheck } from 'react-icons/bs';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
    height: 100vh;
`;

export const Title = styled.h1`
  color: #FFFFFF;
  font-family: Inter;
font-size: 20px;
font-weight: 700;
line-height: 26px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
display: flex;
justify-content: center;
margin-top: 52px;
  margin-bottom: 32px;

`;

export const AmountSection = styled.div`
  margin-bottom: 48px;
  text-align: center;
`;

export const AmountText = styled.div`
  font-size: 40px;
  font-weight: 600;
  margin-bottom: 8px;
`;

export const AmountLabel = styled.div`
  color: rgba(255, 255, 255, 0.6);
  font-size: 16px;
`;

export const ProgressContainer = styled.div`
  position: relative;
  margin-left: 12px;
`;

export const VerticalLine = styled.div`
  position: absolute;
  left: 11px;
  top: 24px;
  width: 2px;
  height: calc(100% - 48px);
  background: rgba(255, 255, 255, 0.2);
`;

export const Step = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  height: 48px;
`;

export const StepDot = styled.div<{ status: 'completed' | 'current' | 'pending' }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${props => {
    switch (props.status) {
      case 'completed':
        return '#4CD964';
      case 'current':
        return '#FFFFFF';
      default:
        return 'rgba(255, 255, 255, 0.2)';
    }
  }};
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
`;

export const StepText = styled.span<{ status: 'completed' | 'current' | 'pending' }>`
  color: ${props => {
    switch (props.status) {
      case 'completed':
        return '#4CD964';
      case 'current':
        return '#FFFFFF';
      default:
        return 'rgba(255, 255, 255, 0.6)';
    }
  }};
  font-size: 16px;
`;

export const TransactionInfo = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 48px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
`;

export const CheckIcon = styled(BsCheck)`
  color: #1c2127;
  font-size: 16px;
`;