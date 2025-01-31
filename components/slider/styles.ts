import styled, { css, keyframes } from "styled-components";

const titleFadeUp = keyframes`
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const slideEnter = (direction: string) => keyframes`
  0% { transform: translateX(${direction === "right" ? "100%" : "-100%"}); }
  100% { transform: translateX(0); }
`;

export const Container = styled.div<{ $isActive: boolean }>`
  width: 100%;
  height: 100dvh;
  max-height: 100dvh;
  padding: 2rem;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  overflow: hidden;
  background: ${({ $isActive }) =>
    $isActive
      ? "url('/bg-one.svg') no-repeat center left"
      : "url('/ellipse-bg.svg') no-repeat center top"};
  background-size: 100% 50%;
  touch-action: none;

  @media (min-width: 768px) {
    max-width: 375px;
    margin: 0 auto;
    position: relative;
  }
`;

export const Navigation = styled.div`
  width: 100vw;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  overflow: hidden;

  @media (min-width: 768px) {
    width: 100%;
  }
`;

export const Track = styled.div<{
  $offset: number;
  $isDragging: boolean;
  $isAnimating: boolean;
}>`
  display: flex;
  width: 100%;
  transform: translate3d(${({ $offset }) => $offset}px, 0, 0);
  transition: ${({ $isDragging, $isAnimating }) =>
    $isDragging || !$isAnimating
      ? "none"
      : "transform 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94)"};
  will-change: transform;
  backface-visibility: hidden;
  user-select: none;
`;

export const Slide = styled.div<{
  $isActive: boolean;
  $direction: "left" | "right" | null;
  $isAnimating: boolean;
}>`
  flex: 0 0 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  animation: ${({ $isActive, $direction }) =>
    $isActive &&
    $direction &&
    css`
      ${slideEnter($direction)} 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94)
    `};
`;

export const Image = styled.div<{ $image: string }>`
  width: min(100%, 80vw);
  aspect-ratio: 1;
  background: url(${({ $image }) => $image}) center/contain no-repeat;
  margin: 0 auto;
  transform: translateZ(0);
  pointer-events: none;
`;

export const Title = styled.h1<{ $isActive?: boolean }>`
  color: #fff;
  text-align: center;
  font-size: 2rem;
  line-height: 130%;
  margin: 1rem 0;
  background: url("/dashed.svg") no-repeat center center;
  opacity: 0;
  animation: ${({ $isActive }) =>
    $isActive &&
    css`
      ${titleFadeUp} 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards
    `};
`;

export const Text = styled.p`
  font-size: clamp(1rem, 2vw, 1.1rem);
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  max-width: min(80%, 375px);
`;

export const SwipeButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 40px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  width: min(100%, 340px);
  border: none;
  cursor: pointer;
  transition: background 0.2s ease;
  touch-action: manipulation;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
  &:active {
    transform: scale(0.98);
  }
`;

export const LearnMoreLinkWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  color: #bac2cc;
  text-align: center;
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
  text-decoration-line: underline;
`;
