// components/CryptoSelector/styles.ts
import styled from 'styled-components';

export const SelectorButton = styled.button`
  width: 100%;
  background: rgba(27, 38, 44, 0.95);
  border: none;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
`;

export const CoinInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const CoinIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #26A17B;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CoinName = styled.span`
  color: #FFFFFF;
  font-size: 20px;
  font-weight: 500;
  font-family: 'Inter', sans-serif;
`;

export const NetworkInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const NetworkName = styled.span`
  color: rgba(255, 255, 255, 0.6);
  font-size: 16px;
  font-family: 'Inter', sans-serif;
`;

export const DropdownContainer = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: rgba(27, 38, 44, 0.95);
  border-radius: 16px;
  overflow: hidden;
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
`;

export const DropdownOption = styled.button`
  width: 100%;
  background: none;
  border: none;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

export const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
`;