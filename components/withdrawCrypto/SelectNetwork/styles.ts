import styled from "styled-components";
import { Container } from "../withdrawusdt/styles";

interface MainContainerProps {
    $hasWarning?: boolean;
}
export const BottomContainer = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 375px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const WarningMessage = styled.div`
 color: #A4A8AB;

  font-family: Inter;
font-size: 12px;
font-weight: 500;
line-height: 22px;
letter-spacing: -0.40799999237060547px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
padding: 10px;
background: #222E34;
border-radius:10px;
`;

export const ContinueButton = styled.button`
  width: 100%;
  padding: 16px;
background: #D6FC3E;
  border: none;
  border-radius: 12px;
  font-family: Inter;
font-size: 16px;
font-weight: 600;
line-height: 22px;
letter-spacing: -0.40799999237060547px;
text-align: center;
text-underline-position: from-font;
text-decoration-skip-ink: none;

  cursor: pointer;
  transition: opacity 0.2s;
  margin-bottom: 70px; // Space for bottom navigation

  &:hover {
    opacity: 0.9;
  }
`;

export const MainContainer = styled(Container)<MainContainerProps>`
    position: relative;
    max-width: 375px;
    min-height: 80vh;
    padding-bottom: ${({ $hasWarning }) => $hasWarning ? '200px' : '0'};
`;