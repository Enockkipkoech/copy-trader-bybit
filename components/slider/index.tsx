import React, {
  useEffect,
  useRef,
  useCallback,
  useState,
  memo
} from "react";
import * as S from "./styles";
import { DotIndicator } from "./DotsSlider";
import { SwipeButton } from "./SwipeButton";
import Link from "next/link";
import Footer from "./Footer";
import { SlideContent } from "./types";


interface AdvancedSliderProps {
  slides: SlideContent[]
  onComplete?: () => void
  autoPlayInterval?: number
}

function useSlider({ slides, onComplete }: { slides: SlideContent[]; onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [offset, setOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [direction, setDirection] = useState<"left" | "right" | null>(null)

  const goToSlide = useCallback(
    (index: number) => {
      if (index !== currentIndex) {
        setDirection(index > currentIndex ? "right" : "left")
        setCurrentIndex(index)
        if (index === slides.length && onComplete) {
          onComplete()
        }
      }
    },
    [currentIndex, slides.length, onComplete]
  )

  useEffect(() => {
    if (trackRef.current) {
      setOffset(-trackRef.current.clientWidth * currentIndex)
    }
  }, [currentIndex])

  const handleMouseDown = useCallback(
    (e: MouseEvent) => {
      setIsDragging(true)
      setStartX(e.clientX)
    },
    []
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !trackRef.current) return
      const dx = e.clientX - startX
      trackRef.current.style.transform = `translate3d(${offset + dx}px, 0, 0)`
    },
    [isDragging, startX, offset]
  )

  const handleMouseUp = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 50) {
        if (dx < 0 && currentIndex < slides.length - 1) {
          goToSlide(currentIndex + 1)
        } else if (dx > 0 && currentIndex > 0) {
          goToSlide(currentIndex - 1)
        }
      }
      setIsDragging(false)
    },
    [isDragging, startX, currentIndex, slides.length, goToSlide]
  )

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      container.addEventListener("mousedown", handleMouseDown)
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
    }
    return () => {
      if (container) {
        container.removeEventListener("mousedown", handleMouseDown)
      }
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseup", handleMouseUp)
    }
  }, [handleMouseDown, handleMouseMove, handleMouseUp])

  return {
    containerRef,
    trackRef,
    currentIndex,
    offset,
    isDragging,
    direction,
    goToSlide
  }
}

export const Slider = memo(function AdvancedSlider({
  slides,
  onComplete,
  autoPlayInterval = 5000
}: AdvancedSliderProps) {
  const { containerRef, trackRef, currentIndex, offset, isDragging, direction, goToSlide } = useSlider({
    slides,
    onComplete
  })
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const next = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      goToSlide(currentIndex + 1)
    } else {
      goToSlide(0)
    }
  }, [currentIndex, slides.length, goToSlide])

  const startAutoPlay = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    autoPlayRef.current = setInterval(() => {
      next()
    }, autoPlayInterval)
  }, [autoPlayInterval, next])

  const stopAutoPlay = useCallback(() => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current)
      autoPlayRef.current = null
    }
  }, [])

  const handleInteraction = useCallback(() => {
    setIsAutoPlaying(false)
    stopAutoPlay()
    setTimeout(() => {
      setIsAutoPlaying(true)
    }, 5000)
  }, [stopAutoPlay])

  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay()
    }
    return () => {
      stopAutoPlay()
    }
  }, [isAutoPlaying, currentIndex, startAutoPlay, stopAutoPlay])

  useEffect(() => {
    if (isDragging) {
      handleInteraction()
    }
  }, [isDragging, handleInteraction])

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
            <S.Slide key={slide.id} $isActive={i === currentIndex} $direction={direction}>
              <S.Image $image={slide.image} />
              <S.Title $isActive={i === currentIndex}>{slide.title}</S.Title>
              <S.Text>{slide.text}</S.Text>
            </S.Slide>
          ))}
        </S.Track>
        <DotIndicator currentIndex={currentIndex} total={slides.length} goToSlide={next} />
      </S.Navigation>
      <SwipeButton />
      <S.LearnMoreLinkWrapper>
        <Link href="/learn-more">Learn More about Dollars App</Link>
      </S.LearnMoreLinkWrapper>
      <Footer />
    </S.Container>
  )
})
Slider.displayName = "AdvancedSlider";
