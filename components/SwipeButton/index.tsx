import { useRouter } from "next/router";
import { useState, useRef, memo } from "react";
import { BsArrowRight } from "react-icons/bs";
import { HiChevronRight } from "react-icons/hi";
import {
  SwipeButtonContainer,
  ButtonContainer,
  SwipeIcon,
  RightArrows,
  Arrow,
  SwipeText,
} from "./styles";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";

const SwipeButton = memo(() => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [position, setPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleStart = (clientX: number) => {
    setIsDragging(true);
    startX.current = clientX - position;
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;

    const containerWidth = containerRef.current?.offsetWidth || 0;
    const maxSwipe = containerWidth - 100;
    const newPosition = clientX - startX.current;

    setPosition(Math.max(0, Math.min(newPosition, maxSwipe)));
  };

  const handleEnd = () => {
    setIsDragging(false);

    const containerWidth = containerRef.current?.offsetWidth || 0;
    const threshold =
      window.innerWidth <= 480
        ? containerWidth * 0.5 // 50% threshold for small screens
        : containerWidth * 0.7; // Original 70% for larger screens

    if (position > threshold) {
      setPosition(0);

      if (isAuthenticated) {
        router.push("/copytrading");
      } else {
        router.push("/auth");
      }
    } else {
      setPosition(0);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    handleStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      handleEnd();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleEnd();
  };

  return (
    <SwipeButtonContainer
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <ButtonContainer ref={containerRef}>
        <SwipeIcon
          $position={position}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <BsArrowRight size={24} />
        </SwipeIcon>
        <SwipeText>Swipe to start</SwipeText>
        <RightArrows>
          <Arrow $opacity={0.4}>
            <HiChevronRight size={20} />
          </Arrow>
          <Arrow $opacity={0.7}>
            <HiChevronRight size={20} />
          </Arrow>
          <Arrow $opacity={1}>
            <HiChevronRight size={20} />
          </Arrow>
        </RightArrows>
      </ButtonContainer>
    </SwipeButtonContainer>
  );
});

SwipeButton.displayName = "SwipeButton";

export default SwipeButton;
