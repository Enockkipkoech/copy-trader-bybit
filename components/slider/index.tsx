import React, { useState, useRef, useCallback, useEffect, memo } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import * as S from "./styles";
import { DotIndicator } from "./DotsSlider";
import { SwipeButton } from "./SwipeButton";
import Link from "next/link";
import Footer from "./Footer";
import { SlideContent } from "./types";

interface SliderProps {
  slides: SlideContent[];
  onComplete?: () => void;
  autoPlayInterval?: number;
}

export const Slider = memo(function Slider({
  slides,
  onComplete,
  autoPlayInterval = 5000,
}: SliderProps) {
  const autoplayRef = useRef(
    Autoplay({ delay: autoPlayInterval, stopOnInteraction: false })
  );
  const [emblaRef, embla] = useEmblaCarousel({ loop: true }, [
    autoplayRef.current,
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!embla) return;
    const index = embla.selectedScrollSnap();
    setSelectedIndex(index);
    if (onComplete && index === slides.length - 1) onComplete();
  }, [embla, onComplete, slides.length]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect);
    onSelect();
  }, [embla, onSelect]);

  return (
    <S.Container $isActive={selectedIndex === 0}>
      <S.Embla ref={emblaRef}>
        <S.EmblaContainer>
          {slides.map((slide, i) => (
            <S.EmblaSlide key={`${slide.id}-${i}`}>
              <S.Image $image={slide.image} />
              <S.Title
                $isActive={i === selectedIndex}
                dangerouslySetInnerHTML={{ __html: slide.title }}
              />
              <S.Text>{slide.text}</S.Text>
            </S.EmblaSlide>
          ))}
        </S.EmblaContainer>
      </S.Embla>
      <DotIndicator
        currentIndex={selectedIndex}
        total={slides.length}
        goToSlide={() => embla && embla.scrollNext()}
      />
      <SwipeButton />
      <S.LearnMoreLinkWrapper>
        <Link href="/learn-more">Learn More about Dollars App</Link>
      </S.LearnMoreLinkWrapper>
      <Footer />
    </S.Container>
  );
});

export default Slider;
