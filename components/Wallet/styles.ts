// components/Wallet/styles.ts
import styled from "styled-components";

export const PageContainer = styled.div`
  position: relative;
  width: 100%;
  background: #1b262c;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const WalletContainer = styled.div`
  width: 100%;
  background: #1b262c;
  position: relative;
  display: flex;
  flex-direction: column;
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
  display: flex;
  flex-direction: column;
  text-align: center;
`;

export const BalanceLabel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 400;
  margin-bottom: 8px;
  font-family: Inter;
`;

export const BalanceAmount = styled.div`
  font-size: 40px;
  font-weight: 600;
  color: #ffffff;
  line-height:52px
  font-family: Inter;

`;

export const BalanceChange = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-family: Inter;
  font-size: 16px;
  font-weight: 500;

  .percentage {
    color: #02c173;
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

export const PercentageWrapper = styled.span<{ $isPositive: boolean }>`
  display: flex;
  align-items: center;
  gap: 2px;
  color: ${(props) => (props.$isPositive ? "#00B087" : "#FF6B6B")};
`;

export const ActionButtons = styled.div`
  position: sticky;
  top: -20px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 24px;
  margin: 10px 0 20px 0;
  z-index: 10;
  background: ${(props) => props.theme.colors.background};
`;

export const ActionButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: #ffffff;
  border-radius: 16px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 120%;
    height: 120%;
    border-radius: inherit;
    background: rgba(255, 255, 255, 0.02);
    transform: translate(-50%, -50%) scale(0);
    transition: transform 0.2s ease, opacity 0.2s ease;
    opacity: 0;
  }

  &:active:before {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
    transition: transform 0.1s ease, opacity 0.1s ease;
  }

  @media (min-width: 600px) {
    cursor: pointer;
  }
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

export const TabBar = styled("div")(({ theme }) => ({
  position: "sticky",
  top: "110px",
  zIndex: 10,
  background: theme.colors.background,
  height: "50px",
  display: "flex",
  gap: "10px",
  margin: "20px 0 8px 0",
  width: "100%",
  button: {
    padding: "0",
    border: "none",
    fontFamily: "DM Sans",
    fontSize: "16px",
    fontWeight: 500,
    cursor: "pointer",
    color: `${theme.colors.text}99`,
    backgroundColor: "transparent",
    "&:hover": {
      backgroundColor: "transparent",
    },
    "&:focus": {
      outline: "none",
      color: theme.colors.text,
    },
    "&:active": {
      transform: "scale(1.01)",
    },
    "&.active": {
      color: theme.colors.text,
    },
  },
}));
