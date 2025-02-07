import { useCallback, useEffect, useRef, useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { useRouter } from "next/router";

const slideAnimation = keyframes`
  0% { transform: translateX(-10px); opacity: 0.3; }
  50% { transform: translateX(0); opacity: 1; }
  100% { transform: translateX(-10px); opacity: 0.3; }
`;

const successAnimation = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

const Container = styled.div<{ $isDragging: boolean; $isSuccess: boolean }>`
  position: relative;
  width: min(90%, 90vw);
  height: 72px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px;
  border-radius: 40px;
  user-select: none;
  touch-action: none;
  ${({ $isSuccess }) =>
    $isSuccess &&
    css`
      animation: ${successAnimation} 0.5s ease-out;
    `}
`;

const BackgroundGlow = styled.div<{ $dragProgress: number }>`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(255, 255, 255, ${({ $dragProgress }) => 0.1 + $dragProgress * 0.2})
      100%
  );
  border-radius: 16px;
  border: 1px solid #5b676c;
  transition: background 0.3s ease;
  backdrop-filter: blur(10px);
  z-index: 1;
  -webkit-backdrop-filter: blur(10px);
`;

const IconContainer = styled.div<{ $offsetX: number; $isSuccess: boolean }>`
  width: 56px;
  height: 56px;
  background: white;
  border-radius: 16px;
  display: grid;
  place-items: center;
  transform: translateX(${({ $offsetX }) => $offsetX}px);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  ${({ $isSuccess }) =>
    $isSuccess &&
    css`
      background: #d6fc3e;
      svg {
        stroke: #000;
      }
    `}
  z-index: 3;
`;

const ArrowIcon = styled.div<{ $index: number; $isDragging: boolean }>`
  color: rgba(255, 255, 255, 0.6);
  font-size: 24px;
  animation: ${slideAnimation} 1.5s infinite;
  animation-delay: ${({ $index }) => $index * 0.2}s;
  opacity: ${({ $isDragging }) => ($isDragging ? 0.3 : 1)};
`;

const Text = styled.span`
  position: relative;
  color: white;
  font-size: 16px;
  font-weight: 400;
  flex: 1;
  text-align: center;
  z-index: 3;
`;

const Arrows = styled.div`
  display: flex;
  gap: 2px;
  margin-right: 12px;
  z-index: 3;
`;

interface SwipeButtonProps {
  onComplete?: () => void;
  currentSlide?: number;
  totalSlides?: number;
  goToNextSlide?: () => void;
}

export const SwipeButton = ({
  onComplete,
  currentSlide = 0,
  totalSlides = 1,
  goToNextSlide,
}: SwipeButtonProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const [dragProgress, setDragProgress] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleStart = useCallback((clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
  }, []);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!isDragging) return;

      const diff = clientX - startX;
      const maxOffset = buttonRef.current!.offsetWidth * 0.8;
      const newOffset = Math.max(0, Math.min(diff, maxOffset));
      setOffsetX(newOffset);
      setDragProgress(newOffset / maxOffset);
    },
    [isDragging, startX]
  );

  const handleEnd = useCallback(() => {
    const threshold = buttonRef.current!.offsetWidth * 0.5;
    if (offsetX > threshold) {
      setDragProgress(0);
      setOffsetX(0);
      setIsDragging(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        if (currentSlide < totalSlides - 1) {
          goToNextSlide?.();
        } else {
          onComplete?.();
          router.push("/auth");
        }
      }, 500);
    } else {
      setDragProgress(0);
      setOffsetX(0);
      setIsDragging(false);
    }
  }, [offsetX, currentSlide, totalSlides, onComplete, goToNextSlide, router]);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const touchStart = (e: TouchEvent) => handleStart(e.touches[0].clientX);
    const touchMove = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX);
    };
    const touchEnd = () => handleEnd();

    const mouseDown = (e: MouseEvent) => handleStart(e.clientX);
    const mouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const mouseUp = () => handleEnd();

    button.addEventListener("touchstart", touchStart, { passive: true });
    button.addEventListener("touchmove", touchMove, { passive: false });
    button.addEventListener("touchend", touchEnd);

    button.addEventListener("mousedown", mouseDown);
    button.addEventListener("mousemove", mouseMove);
    button.addEventListener("mouseup", mouseUp);

    return () => {
      button.removeEventListener("touchstart", touchStart);
      button.removeEventListener("touchmove", touchMove);
      button.removeEventListener("touchend", touchEnd);

      button.removeEventListener("mousedown", mouseDown);
      button.removeEventListener("mousemove", mouseMove);
      button.removeEventListener("mouseup", mouseUp);
    };
  }, [handleStart, handleMove, handleEnd]);

  return (
    <Container ref={buttonRef} $isDragging={isDragging} $isSuccess={isSuccess}>
      <BackgroundGlow $dragProgress={dragProgress} />
      <IconContainer $offsetX={offsetX} $isSuccess={isSuccess}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#000"
        >
          {isSuccess ? (
            <path
              d="M20 6L9 17l-5-5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M5 12h14M13 5l7 7-7 7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </IconContainer>
      <Text>Swipe to start</Text>
      <Arrows>
        {[0, 1, 2].map((i) => (
          <ArrowIcon key={i} $index={i} $isDragging={isDragging}>
            ›
          </ArrowIcon>
        ))}
      </Arrows>
    </Container>
  );
};
