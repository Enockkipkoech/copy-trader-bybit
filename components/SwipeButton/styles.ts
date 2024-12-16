// components/SwipeButton/styles.ts
import styled from 'styled-components';

export const SwipeButtonContainer = styled.div`
  position: fixed;
  bottom: -72px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 48px);
  max-width: 400px;
  overflow: hidden; 
  border-radius: 16px; 
  isolation: isolate;
  background: rgba(27, 38, 44, 1);
`;


export const ButtonContainer = styled.div`
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  height: 72px;
  border-radius: 16px;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(12px);
  color: white;
  font-family: Sk-Modernist, sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 20.8px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  position: relative;
  user-select: none;
`;

export const SwipeText = styled.span`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
`;

export const SwipeIcon = styled.div<{ $position: number }>`
  width: 56px;
  height: 56px;
  background: white;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: black;
  position: absolute;
  transform: translateX(${props => props.$position}px);
  cursor: grab;
  transition: transform 0.2s ease;
  
  &:active {
    cursor: grabbing;
  }
`;

export const RightArrows = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
`;

export const Arrow = styled.div<{ $opacity: number }>`
  color: rgba(255, 255, 255, ${props => props.$opacity});
  display: flex;
  align-items: center;
`;