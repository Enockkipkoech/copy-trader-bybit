import styled, { css, keyframes } from "styled-components";

export const slideAnimations = {
  slideRight: keyframes`
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  `,
  slideLeft: keyframes`
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
  `,
  fadeIn: keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
  `,
  titleFadeUp: keyframes`
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  `
};

export const Container = styled.div<{ $isActive: boolean }>`
  width: 100%;
  height: 100vh;
  background: ${({ $isActive }) =>
    $isActive
      ? css`
           url("/bg-one.svg") no-repeat center left;
          background-size: 100% 50%;
        `
      : css`
          url("/ellipse-bg.svg") no-repeat center top;
          background-size: 100% 50%;
        `};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  @media screen and (min-width: 768px) {
    width: 420px;
  }
`;

export const Navigation = styled.div`
  width: 100%;
  height: max-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
`;

export const Track = styled.div<{ $offset: number; $isDragging: boolean }>`
  display: flex;
  width: 100%;
  height: max-content;
  transform: translate3d(${({ $offset }) => $offset}px, 0, 0);
  transition: ${({ $isDragging }) =>
    $isDragging ? "none" : "transform 0.4s ease"};
  will-change: transform;
`;

export const Slide = styled.div<{
  $isActive: boolean;
  $direction: "left" | "right" | null;
}>`
  flex: 0 0 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  animation: ${({ $isActive, $direction }) =>
    $isActive &&
    $direction &&
    css`
      ${$direction === "right"
        ? slideAnimations.slideRight
        : slideAnimations.slideLeft} 0.5s,
      ${slideAnimations.fadeIn} 0.5s;
    `};
`;

export const Image = styled.div<{ $image: string }>`
  width: min(100%, 80vw);
  aspect-ratio: 1;
  background: url(${({ $image }) => $image}) center / contain no-repeat;
`;

export const Title = styled.h1<{ $isActive?: boolean }>`
  color: #fff;
  text-align: center;
  font-family: inherit;
  font-size: 2rem;
  line-height: 130%;
  margin: 1rem 0;
  background: url("/dashed.svg") no-repeat center center;
  opacity: 0;
  animation: ${({ $isActive }) => 
    $isActive && css`${slideAnimations.titleFadeUp} 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards`};
`;

export const Text = styled.p`
  font-size: clamp(1rem, 2vw, 1.1rem);
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  max-width: min(80%, 420px);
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
  text-decoration-style: solid;
  text-decoration-skip-ink: none;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;
`;
