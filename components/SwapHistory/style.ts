import styled from "styled-components";

export const Container = styled.div`
  background-color: #1b262c;
  padding: 1.5rem;
  border-radius: 10px;
  width: 100%;
  height: 100%;
`;

export const Header = styled.div`
  margin-bottom: 1.5rem;
`;

export const Title = styled.h2`
  color: #fff;
  font-family: Inter;
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  margin-bottom: 1rem;
`;

export const TabContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const TabButton = styled.button`
  color: white;
  opacity: 0.8;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  &:hover {
    opacity: 1;
  }
`;

export const SwapList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const SwapItem = styled.div`
  background-color: #29363d;
  border-radius: 0.5rem;
  padding: 1rem;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #29363d;
  }
`;

export const SwapContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

interface SwapSectionProps {
  $isTo?: boolean;
}

export const SwapSection = styled.div<SwapSectionProps>`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  text-align: ${(props) => (props.$isTo ? "right" : "left")};
`;

export const Label = styled.p`
  color: rgba(255, 255, 255, 0.6);
  font-family: Inter;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const Amount = styled.span`
  color: #fff;
  font-family: Inter;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const Value = styled.p`
  color: var(--White, #fff);
  font-family: "DM Sans";
  font-size: 11px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  opacity: 0.6;
`;

interface TransactionStatusProps {
  $status: 'success' | 'failed' | 'pending';
}

export const TransactionStatus = styled.span<TransactionStatusProps>`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  color: white;
  text-transform: capitalize;
  display: inline-flex;
  align-items: center;
`;

export const LoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  color: #666666;
`;

export const TransactionHash = styled.a`
  font-size: 12px;
  color: #1A73E8;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  &:hover {
    text-decoration: underline;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #666666;
  font-size: 14px;
`;

export const DateText = styled.div`
  margin-bottom: 10px;
  font-size: 14px;
  color: #666;
`;

export const StatusContainer = styled.div`
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
`;
