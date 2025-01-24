import React from "react";
import * as S from "./styles";
import { useSlider } from "@/hooks/useSlider";
import { SlideContent } from "./types";
import { DotIndicator } from "./DotsSlider";
import { SwipeButton } from "./SwipeButton";

interface AdvancedSliderProps {
  slides: SlideContent[];
  onComplete?: () => void;
}

export const Slider = React.memo(
  ({ slides, onComplete }: AdvancedSliderProps) => {
    const {
      containerRef,
      trackRef,
      currentIndex,
      offset,
      isDragging,
      direction,
      goToSlide,
    } = useSlider({ slides, onComplete });

    const next = () => {
      if (currentIndex < slides.length - 1) goToSlide(currentIndex + 1);
      else if (onComplete) onComplete();
    };

    return (
      <S.Container $isActive={currentIndex === 0} ref={containerRef}>
        <S.Navigation>
          <S.Track ref={trackRef} $offset={offset} $isDragging={isDragging}>
            {slides.map((slide, i) => (
              <S.Slide
                key={slide.id}
                $isActive={i === currentIndex}
                $direction={direction}
              >
                <S.Image $image={slide.image} />
                <S.Title>{slide.title}</S.Title>
                <S.Text>{slide.text}</S.Text>
              </S.Slide>
            ))}
          </S.Track>

          <DotIndicator currentIndex={currentIndex} total={slides.length} goToSlide={next} />
        </S.Navigation>
        <SwipeButton />
      </S.Container>
    );
  }
);

Slider.displayName = "AdvancedSlider";
