// components/SwipeButton/index.tsx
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

const SwipeButton = memo(() => {
  const router = useRouter();
  const [position, setPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startX.current = e.touches[0].clientX - position;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;

    const containerWidth = containerRef.current?.offsetWidth || 0;
    const maxSwipe = containerWidth - 100;
    const newPosition = e.touches[0].clientX - startX.current;

    setPosition(Math.max(0, Math.min(newPosition, maxSwipe)));
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    const containerWidth = containerRef.current?.offsetWidth || 0;
    const threshold = containerWidth * 0.7;

    if (position > threshold) {
      setPosition(0);
      router.push("/auth");
    } else {
      setPosition(0);
    }
  };

  return (
    <SwipeButtonContainer>
      <ButtonContainer ref={containerRef}>
        <SwipeIcon
          $position={position}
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
