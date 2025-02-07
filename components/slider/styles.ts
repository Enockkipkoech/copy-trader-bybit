import styled, { css, keyframes } from "styled-components";

const titleFadeUp = keyframes`
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Container = styled.div<{ $isActive: boolean }>`
  display: flex;
  width: 100%;
  min-height: 100dvh;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  // justify-content: space-evenly;
  align-items: center;
  overflow: hidden;
  background: ${({ $isActive }) =>
    $isActive
      ? "url('/bg-one.svg') no-repeat center left"
      : "url('/ellipse-bg.svg') no-repeat center top"};
  background-size: 100% 50%;
  overflow-y: auto;
  overflow-x: hidden;

  @media (min-width: 768px) {
    max-width: 375px;
    margin: 0 auto;
    position: relative;
  }
`;

export const Embla = styled.div`
  width: 100%;
  overflow: hidden;
  margin-bottom: 1.5rem;
  flex-shrink: 0;
`;

export const EmblaContainer = styled.div`
  display: flex;
  will-change: transform;
`;

export const EmblaSlide = styled.div`
  flex: 0 0 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
`;

export const Image = styled.div<{ $image: string }>`
  width: 100%;
  aspect-ratio: 1;
  background: url(${({ $image }) => $image}) center / contain no-repeat;
  margin: 0 auto;
  transform: translateZ(0);
`;

export const Title = styled.h1<{ $isActive?: boolean }>`
  color: #fff;
  text-align: center;
  font-family: inherit;
  font-size: 2rem;
  line-height: 155%;
  margin: 1rem 0;
  opacity: 0;
  position: relative;
  span {
    position: relative;
    &::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      height: 100%;
      background: url("/dashed.svg");
      background-size: 100% 100%;
      background-repeat: no-repeat;
      z-index: 1;
    }
  }
  animation: ${({ $isActive }) =>
    $isActive &&
    css`
      ${titleFadeUp} 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards;
    `};
`;

export const Text = styled.p`
  font-size: clamp(1rem, 2vw, 1.1rem);
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  max-width: min(80%, 375px);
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
