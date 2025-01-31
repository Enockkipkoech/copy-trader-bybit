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

const CarouselData = [
  {
    title: "Easy Transactions",
    statement: "Deposit, withdraw, swap seamlessly anytime",
    image: "/wallet/easy-transaction.gif",
    path: "",
  },
  {
    title: "Instant Swap",
    statement: "Swap coins instantly with no delays.",
    image: "/wallet/instant-swap.gif",
    path: "",
  },
  {
    title: "Secure Wallet",
    statement: "Store, manage your assets safely and easily.",
    image: "/wallet/secure-wallet.gif",
    path: "",
  },
];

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
        customDotsTop="5px"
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
        items={CarouselData.map((data, i) => (
          <div
            style={{ display: "flex", flexDirection: "row", width: "100%" }}
            key={i}
          >
            <S.Container>
              <S.ContentWrapper>
                <S.SubTitle>{data.title}</S.SubTitle>
                <S.Title>{data.statement}</S.Title>
              </S.ContentWrapper>
              <S.ImageWrapper>
                <img src={data.image} alt={data.title} />
              </S.ImageWrapper>
            </S.Container>
          </div>
        ))}
        disableDotsControls
        infinite
        disableButtonsControls
        autoPlayInterval={6250}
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
