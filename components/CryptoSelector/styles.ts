// components/CryptoSelector/styles.ts
import styled from 'styled-components';

export const SelectorButton = styled.button`
  width: 100%;
  background: #222E34;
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
  gap: 6px;
`;

export const CoinIcon = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;

  img {
    width: 20px;
    height: 20px;
    object-fit: contain;
    transition: transform 0.2s ease;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));

    &:hover {
      transform: scale(1.1);
    }
  }

  &.large img {
    width: 32px;
    height: 32px;
  }

  &.small img {
    width: 25px;
    height: 25px;
  }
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
  gap: 10px;
`;

export const NetworkName = styled.span`
  color: rgba(255, 255, 255, 0.6);
  font-size: 16px;
  font-family: 'Inter', sans-serif;
  background: rgba(42, 56, 64, 1);
  padding: 6px 10px;
  border-radius:4px;
`;

export const DropdownContainer = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: rgba(27, 38, 44, 0.95);
  // border-radius: 16px;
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
  border-radius:10px;

`;

export const NetworkOption = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  gap:16px;
  img {
    width: 16px;
    height: 16px;
    margin-left: 8px;
  }
`;