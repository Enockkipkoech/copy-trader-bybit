import { SlideContent } from "@/components/slider/types"
import { useState, useCallback, useRef, useEffect } from "react"

interface UseSliderProps {
  slides: SlideContent[]
  onComplete?: () => void
}

export const useSlider = ({ slides, onComplete }: UseSliderProps) => {
  const extendedSlides = slides.length > 1 ? [...slides, ...slides] : slides
  const [currentIndex, setCurrentIndex] = useState(
    slides.length > 1 ? slides.length : 0
  )
  const [offset, setOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [direction, setDirection] = useState<"left" | "right" | null>(null)
  const [containerWidth, setContainerWidth] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const startX = useRef(0)
  const currentX = useRef(0)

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
    return () => {
      window.removeEventListener("resize", measure)
    }
  }, [measure])

  const getRealIndex = useCallback(() => {
    if (!slides.length) return 0
    return currentIndex % slides.length
  }, [currentIndex, slides.length])

  const goNext = useCallback(() => {
    if (extendedSlides.length < 2 || isAnimating) return
    setIsAnimating(true)
    setDirection("right")
    const nextIndex = currentIndex + 1
    setCurrentIndex(nextIndex)
    setOffset(-nextIndex * containerWidth)
    if (onComplete && getRealIndex() === slides.length - 1) onComplete()
  }, [
    extendedSlides.length,
    isAnimating,
    currentIndex,
    containerWidth,
    slides.length,
    onComplete,
    getRealIndex
  ])

  const handleDragStart = useCallback(
    (x: number, y: number) => {
      if (isAnimating) return
      setIsDragging(true)
      startX.current = x
      currentX.current = x
    },
    [isAnimating]
  )

  const handleDragMove = useCallback(
    (x: number) => {
      if (!isDragging || isAnimating) return
      const diff = x - currentX.current
      currentX.current = x
      setOffset(o => o + diff)
    },
    [isDragging, isAnimating]
  )

  const handleDragEnd = useCallback(() => {
    if (!isDragging || isAnimating) return
    const threshold = containerWidth * 0.2
    const diff = currentX.current - startX.current
    if (Math.abs(diff) > threshold) {
      if (diff < 0) goNext()
      else {
        if (extendedSlides.length < 2 || isAnimating) return
        setIsAnimating(true)
        setDirection("left")
        const prevIndex = currentIndex - 1
        setCurrentIndex(prevIndex)
        setOffset(-prevIndex * containerWidth)
      }
    } else {
      setOffset(-currentIndex * containerWidth)
    }
    setIsDragging(false)
  }, [
    isDragging,
    isAnimating,
    containerWidth,
    currentIndex,
    extendedSlides.length,
    goNext
  ])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const end = () => {
      if (!isAnimating) return
      setIsAnimating(false)
      if (slides.length < 2) return
      const minIndex = slides.length
      const maxIndex = slides.length * 2 - 1
      let idx = currentIndex
      if (idx < minIndex) {
        idx += slides.length
        setCurrentIndex(idx)
        setOffset(-idx * containerWidth)
      } else if (idx > maxIndex) {
        idx -= slides.length
        setCurrentIndex(idx)
        setOffset(-idx * containerWidth)
      }
    }
    track.addEventListener("transitionend", end)
    return () => {
      track.removeEventListener("transitionend", end)
    }
  }, [isAnimating, currentIndex, containerWidth, slides.length])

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
    goNext
  }
}
