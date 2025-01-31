import React, {
  useEffect,
  useRef,
  useCallback,
  useState,
  memo
} from "react";
import * as S from "./styles";
import { useSlider } from "@/hooks/useSlider";
import { SlideContent } from "./types";
import { DotIndicator } from "./DotsSlider";
import { SwipeButton } from "./SwipeButton";
import Link from "next/link";
import Footer from "./Footer";

interface AdvancedSliderProps {
  slides: SlideContent[];
  onComplete?: () => void;
  autoPlayInterval?: number;
}

export const Slider = memo(
  ({ slides, onComplete, autoPlayInterval = 5000 }: AdvancedSliderProps) => {
    const {
      containerRef,
      trackRef,
      currentIndex,
      offset,
      isDragging,
      direction,
      goToSlide,
    } = useSlider({ slides, onComplete });

    const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const next = useCallback(() => {
      if (currentIndex < slides.length - 1) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(0);
      }
    }, [currentIndex, slides.length, goToSlide]);

    const startAutoPlay = useCallback(() => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
      autoPlayRef.current = setInterval(() => {
        next();
      }, autoPlayInterval);
    }, [autoPlayInterval, next]);

    const stopAutoPlay = useCallback(() => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
    }, []);

    const handleInteraction = useCallback(() => {
      setIsAutoPlaying(false);
      stopAutoPlay();
      setTimeout(() => {
        setIsAutoPlaying(true);
      }, 5000);
    }, [stopAutoPlay]);

    useEffect(() => {
      if (isAutoPlaying) {
        startAutoPlay();
      }
      return () => {
        stopAutoPlay();
      };
    }, [isAutoPlaying, currentIndex, startAutoPlay, stopAutoPlay]);

    useEffect(() => {
      if (isDragging) {
        handleInteraction();
      }
    }, [isDragging, handleInteraction]);

    return (
      <S.Container
        $isActive={currentIndex === 0}
        ref={containerRef}
        onMouseEnter={handleInteraction}
        onTouchStart={handleInteraction}
      >
        <S.Navigation>
          <S.Track ref={trackRef} $offset={offset} $isDragging={isDragging}>
            {slides.map((slide, i) => (
              <S.Slide
                key={slide.id}
                $isActive={i === currentIndex}
                $direction={direction}
              >
                <S.Image $image={slide.image} />
                <S.Title $isActive={i === currentIndex}>{slide.title}</S.Title>
                <S.Text>{slide.text}</S.Text>
              </S.Slide>
            ))}
          </S.Track>

          <DotIndicator
            currentIndex={currentIndex}
            total={slides.length}
            goToSlide={next}
          />
        </S.Navigation>
        <SwipeButton />
        <S.LearnMoreLinkWrapper>
          <Link href={"/learn-more"}>Learn More about Dollars App</Link>
        </S.LearnMoreLinkWrapper>
        <Footer />
      </S.Container>
    );
  }
);

Slider.displayName = "AdvancedSlider";
