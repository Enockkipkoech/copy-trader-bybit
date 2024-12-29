
import styled from 'styled-components';

export const SelectorButton = styled.button<{ $isOpen?: boolean }>`
  width: 100%;
  background: #222E34;
  border: none;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  position: relative;
  
`;

export const CoinInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const CoinIcon = styled.div`
  position: relative;
  width: 28px;
  height: 28px;

  img {
    width: 100%;
    height: 100%;
  }

  .network-icon {
    position: absolute;
    right: -4px;
    bottom: -4px;
    width: 16px;
    height: 16px;
  }
`;

export const CoinName = styled.span`
  color: #FFFFFF;
  font-family: DM Sans;
font-size: 18px;
font-weight: 400;
line-height: 23.44px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;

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
  padding: 6px;
  border-radius:8px;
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


export const DropdownContainer = styled.div<{ isOpen: boolean }>`
  position: absolute;
 top: 0;
 left: 0;
 right: 0;
 background: #222E34;
 border-radius: 16px;
 overflow: hidden;
 display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};

  ${CoinName} {
  color: #FFFFFF;
  font-family: DM Sans;
  font-size: 18px;
  font-weight: 400;
  line-height: 23.44px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;}
  white-space: nowrap;

  ${NetworkName} {
  font-family: DM Sans;
  font-size: 9.8px;
  font-weight: 400;
  line-height: 18.2px;
  text-align: center;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  border-radius:6px;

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

export const WarningMessage = styled.div`
 color: rgba(255,255,255,0.6);
 background: #222E34;
 padding: 16px;
 border-radius: 16px;
 margin: 24px 0;
 text-align: center;
`;



export const ContinueButton = styled.button`
  width: 100%;
  padding: 16px;
  background: #CCFF00;
  border: none;
  border-radius: 12px;
  color: #000000;
  font-size: 18px;
  font-weight: 500;
  margin-top: 16px;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;
