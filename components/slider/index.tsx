import React, { useEffect, useRef, useCallback, useState, memo } from "react"
import * as S from "./styles"
import { DotIndicator } from "./DotsSlider"
import { SwipeButton } from "./SwipeButton"
import Link from "next/link"
import Footer from "./Footer"
import { SlideContent } from "./types"
import { useSlider } from "@/hooks/useSlider"

interface SliderProps {
  slides: SlideContent[]
  onComplete?: () => void
  autoPlayInterval?: number
}

export const Slider = memo(function Slider({
  slides,
  onComplete,
  autoPlayInterval = 5000
}: SliderProps) {
  const {
    containerRef,
    trackRef,
    extendedSlides,
    currentIndex,
    offset,
    isDragging,
    direction,
    isAnimating,
    getRealIndex,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    goNext
  } = useSlider({ slides, onComplete })

  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      handleDragMove(e.clientX)
    },
    [handleDragMove]
  )

  const handleMouseUp = useCallback(() => {
    handleDragEnd()
    window.removeEventListener("mousemove", handleMouseMove)
    window.removeEventListener("mouseup", handleMouseUp)
  }, [handleDragEnd, handleMouseMove])

  const next = useCallback(() => {
    goNext()
  }, [goNext])

  const handleAutoPlay = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    if (isAutoPlaying && slides.length > 1) {
      autoPlayRef.current = setInterval(next, autoPlayInterval)
    }
  }, [isAutoPlaying, slides.length, next, autoPlayInterval])

  useEffect(() => {
    handleAutoPlay()
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    }
  }, [handleAutoPlay])

  const handleInteraction = useCallback(() => {
    setIsAutoPlaying(false)
    if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }, [])

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      handleInteraction()
      handleDragStart(e.clientX, e.clientY)
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
    },
    [handleInteraction, handleDragStart, handleMouseMove, handleMouseUp]
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const onTouchStart = (e: TouchEvent) => {
      handleInteraction()
      handleDragStart(e.touches[0].clientX, e.touches[0].clientY)
    }
    const onTouchMove = (e: TouchEvent) => {
      handleDragMove(e.touches[0].clientX)
    }
    const onTouchEnd = () => {
      handleDragEnd()
    }

    track.addEventListener("touchstart", onTouchStart, { passive: true })
    track.addEventListener("touchmove", onTouchMove, { passive: true })
    track.addEventListener("touchend", onTouchEnd)

    return () => {
      track.removeEventListener("touchstart", onTouchStart)
      track.removeEventListener("touchmove", onTouchMove)
      track.removeEventListener("touchend", onTouchEnd)
      if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    }
  }, [handleInteraction, handleDragStart, handleDragMove, handleDragEnd, trackRef])

  return (
    <S.Container $isActive={getRealIndex() === 0} ref={containerRef}>
      <S.Navigation>
        <S.Track
          ref={trackRef}
          $offset={offset}
          $isDragging={isDragging}
          $isAnimating={isAnimating}
          onMouseDown={handleMouseDown}
        >
          {extendedSlides.map((slide, i) => {
            const active = i === currentIndex
            return (
              <S.Slide
                key={`${slide.id}-${i}`}
                $isActive={active}
                $direction={direction}
                $isAnimating={isAnimating}
              >
                <S.Image $image={slide.image} />
                <S.Title $isActive={active}>{slide.title}</S.Title>
                <S.Text>{slide.text}</S.Text>
              </S.Slide>
            )
          })}
        </S.Track>
        <DotIndicator
          currentIndex={getRealIndex()}
          total={slides.length}
          goToSlide={next}
        />
      </S.Navigation>
      <SwipeButton />
      <S.LearnMoreLinkWrapper>
        <Link href="/learn-more">Learn More about Dollars App</Link>
      </S.LearnMoreLinkWrapper>
      <Footer />
    </S.Container>
  )
})

export default Slider
