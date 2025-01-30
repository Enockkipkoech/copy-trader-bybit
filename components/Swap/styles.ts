import styled from "styled-components";

export const SwapContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  // height: 100%;
  background: #1b262c;
`;

export const SwapWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  // max-width: 480px;
  // padding: 0 10px;
`;

export const TopBar = styled.div`
  position: fixed;
  display: flex;
  width: 85%;
  height: auto;
  align-items: center;
  justify-content: space-between;
  top: 10%;
`;

export const BarGrid = styled.div`
  display: flex;
  width: auto;
  align-items: center;
  justify-content: center;
  gap: 5px;
`;

export const SwapCard = styled.div`
  display: flex;
  border-radius: 18px;
  background: #222e34;
  // padding: 10px;
  width: 100%;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-bottom: 26%;
`;

export const TabsContainer = styled.div`
  display: flex;
  width: 95%;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const TabList = styled.div`
  display: flex;
  gap: 16px;
`;

interface TabProps {
  active: boolean;
}

export const Tab = styled.button<TabProps>`
  color: ${(props) => (props.active ? "#ffffff" : "#7185A9")};
  font-size: 16px;
  font-weight: 400;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  margin-top: 10px;
  transition: color 0.2s;
`;

export const IconsGrid = styled.div`
  display: flex;
  gap: 8px;
`;

export const BoxGrid = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  position: relative;
`;

export const SwapBox = styled.div`
  width: 100%;
  padding: 16px;
  display: flex;
  flex-direction: column;
  background: #28363d;
  border-radius: 10px;
  gap: 8px;
`;

export const SwapBox2 = styled(SwapBox)`
  background: #28363d;
`;

export const SwapGridText = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const SwapText = styled.div`
  font-size: 14px;
  color: #707a83;
  font-weight: 400;
  
`;

export const TokenSelect = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  cursor: pointer;
  color: white;
  padding: 0;
`;

export const TokenGrid = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const TokenImage = styled.img`
  width: 24px;
  height: 24px;
`;

export const TokenSymbol = styled.span`
  color: white;
  font-size: 18px;
  font-weight: 400;
`;

interface DropdownIconProps {
  open: boolean;
}

export const DropdownIcon = styled.div<DropdownIconProps>`
  transform: ${(props) => (props.open ? "rotate(180deg)" : "rotate(0deg)")};
  transition: transform 0.2s;
`;

export const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: #28363d;
  border-radius: 10px;
  width: 160px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 10;
  margin-top: 8px;
`;

export const DropdownItem = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: #364852;
  }
`;

export const TokenInfo = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  color: #707a83;
  font-size: 12px;
  
`;

export const SwapButton = styled.button`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #222e34;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
`;

export const IconButton = styled.button`
  background: #222e34;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ExchangeRate = styled.div`
  color: white;
  font-size: 12px;
  margin: 20px 0;
  width: 90%;
  
  font-weight: 400;
`;

export const ConnectButton = styled.button`
  width: 100%;
  height: 50px;
  background: #364852;
  border: none;
  border-radius: 8px;
  color: #c4c5c7;
  
  font-weight: 400;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.2s;
`;

export const MaxButtonStyled = styled.button`
  background: none;
  border: none;
  padding: 0;
  color: #d6fc3e;
  cursor: pointer;
  
  font-weight: 400;
  margin-left: 4px;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.6;
  }
`;

export const BalanceText = styled(SwapText)`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const ErrorMessage = styled.div`
  color: #ef454a;
  text-align: center;
  margin: 10px 0;
  font-size: 14px;
`;

export const TokenAmount = styled.input`
  width: 100%;
  border: none;
  background: transparent;
  font-size: 24px;
  
  font-weight: 400;
  text-align: right;
  outline: none;
  color: #ffffff;
  padding: 4px 8px;
  opacity: ${(props) => (props.disabled ? "0.5" : "1")};
`;

export const TokenUsdValue = styled.span`
  color: #6c757d;
  font-size: 14px;
  
`;
