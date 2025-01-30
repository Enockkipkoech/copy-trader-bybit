// components/ReferRewards/index.tsx
import React, { useCallback, useRef, useState } from "react";
import * as S from "./styles";
import AliceCarousel from "react-alice-carousel";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
} from "../copytrading/styles";

interface ReferRewardsProps {
  className?: string;
}

const ReferRewards: React.FC<ReferRewardsProps> = ({ className }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<AliceCarousel>(null);

  const onDotClick = useCallback((index: number) => {
    if (carouselRef.current) {
      carouselRef.current.slideTo(index);
    }
  }, []);

  const CarouselCustomDots = ({
    itemsCount,
    activeIndex,
    onDotClick,
  }: {
    itemsCount: number;
    activeIndex: number;
    onDotClick: (index: number) => void;
  }) => {
    return (
      <CarouselCustomDotsContainer
        style={{ display: itemsCount === 1 ? "none" : "" }}
      >
        {Array.from({ length: itemsCount }).map((_, index) => (
          <div
            className="carousel_customDots__button"
            onClick={() => onDotClick(index)}
            key={index}
          >
            <div
              className={
                activeIndex === index
                  ? "carousel_customDots active"
                  : "carousel_customDots"
              }
            />
          </div>
        ))}
      </CarouselCustomDotsContainer>
    );
  };
  return (
    <CarouselContainer>
      <AliceCarousel
        items={Array.from({ length: 3 }).map((_, i) => (
          <div
            style={{ display: "flex", flexDirection: "row", width: "100%" }}
            key={i}
          >
            <S.Container className={className}>
              <S.ContentWrapper>
                <S.SubTitle>Refer Rewards</S.SubTitle>
                <S.Title>Earn 5$ rewards on every successfull referal</S.Title>
              </S.ContentWrapper>
              <S.ImageWrapper>
                <S.StyledImage
                  src="/gift.png"
                  alt="Gift Box Reward"
                  width={100}
                  height={87}
                  priority
                  quality={90}
                />
              </S.ImageWrapper>
            </S.Container>
          </div>
        ))}
        disableDotsControls
        infinite
        disableButtonsControls
        autoPlayInterval={6000}
        autoPlay
        mouseTracking
        onSlideChanged={(event) => {
          const correctIndex = event.item % 3;
          setActiveIndex(correctIndex);
        }}
        ref={carouselRef}
      />
      <CarouselCustomDots
        itemsCount={3}
        onDotClick={onDotClick}
        activeIndex={activeIndex}
      />
    </CarouselContainer>
  );
};

export default ReferRewards;
