import { useEffect, useState } from "react";
import styled, { keyframes, css } from "styled-components";

const grow = keyframes`
  from { width: 8px; }
  to { width: 40px; }
`;

const shrink = keyframes`
  from { width: 40px; }
  to { width: 8px; }
`;

const DotsContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const Dot = styled.div<{ $active: boolean; $wasActive: boolean }>`
  height: 6px;
  background: white;
  border-radius: 999px;
  opacity: ${({ $active, $wasActive }) => ($active ? 1 : $wasActive ? 0.6 : 0.3)};
  transition: opacity 0.3s ease;
  width: ${({ $active }) => ($active ? "54px" : "8px")};
  animation: ${({ $active, $wasActive }) => {
    if ($active) return css`${grow} 0.3s ease forwards`;
    if ($wasActive) return css`${shrink} 0.3s ease forwards`;
    return "none";
  }};
  cursor: pointer;
`;

export const DotIndicator = ({
  currentIndex,
  total,
  goToSlide
}: {
  currentIndex: number;
  total: number;
  goToSlide?: (index: number) => void;
}) => {
  const [prevIndex, setPrevIndex] = useState(currentIndex);
  const [isBigScreen, setIsBigScreen] = useState(false);

  useEffect(() => {
    setPrevIndex(currentIndex);
  }, [currentIndex]);

  useEffect(() => {
    const handleResize = () => {
      setIsBigScreen(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <DotsContainer>
      {Array.from({ length: total }, (_, i) => (
        <Dot
          key={i}
          $active={i === currentIndex}
          $wasActive={i === prevIndex}
          onClick={() => {
            if (isBigScreen && goToSlide) goToSlide(i);
          }}
        />
      ))}
    </DotsContainer>
  );
};
