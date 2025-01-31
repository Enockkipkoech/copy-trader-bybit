import { SlideContent } from "@/components/slider/types"
import { useState, useCallback, useRef, useEffect } from "react"

interface UseSliderProps {
  slides: SlideContent[]
  onComplete?: () => void
}

export const useSlider = ({ slides, onComplete }: UseSliderProps) => {
  const extendedSlides = slides.length > 1 ? [...slides, ...slides] : slides
  const [currentIndex, setCurrentIndex] = useState(slides.length > 1 ? slides.length : 0)
  const [offset, setOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [direction, setDirection] = useState<"left" | "right" | null>(null)
  const [containerWidth, setContainerWidth] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const startX = useRef(0)
  const currentX = useRef(0)
  const slideCount = slides.length

  const measure = useCallback(() => {
    if (containerRef.current) {
      const w = containerRef.current.getBoundingClientRect().width
      setContainerWidth(w)
      setOffset(-currentIndex * w)
    }
  }, [currentIndex])

  useEffect(() => {
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [measure])

  const getRealIndex = useCallback(() => currentIndex % slideCount, [currentIndex, slideCount])

  const animateSlide = useCallback((newIndex: number, dir: "left" | "right") => {
    setIsAnimating(true)
    setDirection(dir)
    setCurrentIndex(newIndex)
    setOffset(-newIndex * containerWidth)
  }, [containerWidth])

  const goNext = useCallback(() => {
    if (extendedSlides.length < 2 || isAnimating) return
    const nextIndex = currentIndex + 1
    animateSlide(nextIndex, "right")
    if (onComplete && getRealIndex() === slideCount - 1) onComplete()
  }, [extendedSlides.length, isAnimating, currentIndex, animateSlide, onComplete, getRealIndex, slideCount])

  const goPrev = useCallback(() => {
    if (extendedSlides.length < 2 || isAnimating) return
    const prevIndex = currentIndex - 1
    animateSlide(prevIndex, "left")
  }, [extendedSlides.length, isAnimating, currentIndex, animateSlide])

  const handleDragStart = useCallback((x: number, y: number) => {
    if (isAnimating) return
    setIsDragging(true)
    startX.current = x
    currentX.current = x
  }, [isAnimating])

  const handleDragMove = useCallback((x: number) => {
    if (!isDragging || isAnimating) return
    const diff = x - currentX.current
    currentX.current = x
    setOffset(o => o + diff)
  }, [isDragging, isAnimating])

  const handleDragEnd = useCallback(() => {
    if (!isDragging || isAnimating) return
    const threshold = containerWidth * 0.1
    const diff = currentX.current - startX.current

    if (Math.abs(diff) > threshold) {
      diff < 0 ? goNext() : goPrev()
    } else {
      setOffset(-currentIndex * containerWidth)
    }
    setIsDragging(false)
  }, [isDragging, isAnimating, containerWidth, currentIndex, goNext, goPrev])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const handleTransitionEnd = () => {
      if (!isAnimating) return
      setIsAnimating(false)
      
      if (slideCount < 2) return
      const minIndex = slideCount
      const maxIndex = slideCount * 2 - 1
      
      let newIndex = currentIndex
      if (currentIndex < minIndex) newIndex += slideCount
      if (currentIndex > maxIndex) newIndex -= slideCount
      
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex)
        setOffset(-newIndex * containerWidth)
      }
    }

    track.addEventListener("transitionend", handleTransitionEnd)
    return () => track.removeEventListener("transitionend", handleTransitionEnd)
  }, [isAnimating, currentIndex, containerWidth, slideCount])

  return {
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
    goNext,
    goPrev
  }
}