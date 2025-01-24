import { SlideContent } from "@/components/slider/types";
import { useState, useCallback, useRef, useEffect } from "react";

interface UseSliderProps {
  slides: SlideContent[];
  onComplete?: () => void;
}

export const useSlider = ({ slides, onComplete }: UseSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const currentX = useRef(0);

  const measure = useCallback(() => {
    if (containerRef.current) {
      const w = containerRef.current.getBoundingClientRect().width;
      setContainerWidth(w);
      setOffset(-(currentIndex * w));
    }
  }, [currentIndex]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const handleDragStart = useCallback((x: number) => {
    setIsDragging(true);
    startX.current = x;
    currentX.current = x;
  }, []);

  const handleDragMove = useCallback(
    (x: number) => {
      if (!isDragging) return;
      const diff = x - currentX.current;
      currentX.current = x;
      setOffset((p) => p + diff);
    },
    [isDragging]
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    const threshold = containerWidth * 0.2;
    const diff = currentX.current - startX.current;
    let next = currentIndex;
    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentIndex > 0) {
        next = currentIndex - 1;
        setDirection("left");
      } else if (diff < 0 && currentIndex < slides.length - 1) {
        next = currentIndex + 1;
        setDirection("right");
      }
    }
    setCurrentIndex(next);
    setOffset(-(next * containerWidth));
    setIsDragging(false);
  }, [isDragging, containerWidth, currentIndex, slides.length]);

  const goToSlide = useCallback(
    (i: number) => {
      if (i < 0 || i >= slides.length) return;
      setDirection(i > currentIndex ? "right" : "left");
      setCurrentIndex(i);
      setOffset(-(i * containerWidth));
    },
    [currentIndex, containerWidth, slides.length]
  );

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const start = (e: TouchEvent) => handleDragStart(e.touches[0].clientX);
    const move = (e: TouchEvent) => {
      e.preventDefault();
      handleDragMove(e.touches[0].clientX);
    };
    const end = () => handleDragEnd();
    t.addEventListener("touchstart", start, { passive: true });
    t.addEventListener("touchmove", move, { passive: false });
    t.addEventListener("touchend", end);
    return () => {
      t.removeEventListener("touchstart", start);
      t.removeEventListener("touchmove", move);
      t.removeEventListener("touchend", end);
    };
  }, [handleDragStart, handleDragMove, handleDragEnd]);

  return {
    containerRef,
    trackRef,
    currentIndex,
    offset,
    isDragging,
    direction,
    goToSlide,
  };
};