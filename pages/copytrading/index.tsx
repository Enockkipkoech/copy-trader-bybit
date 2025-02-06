import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import AliceCarousel from "react-alice-carousel";
import { YellowButton } from "@/components/common/common-styles";
import { PageContainer } from "@/components/Wallet/styles";
import Layout from "@/components/Layout";
import { useRouter } from "next/router";

import {
  CarouselCustomDotsContainer,
  HomeContainer,
  HomeWrapper,
  CarouselContainer,
  TradersContiner,
  TopCard,
  ProfileCard,
  ProSubTitle,
} from "@/components/copytrading/styles";
import { IShiller } from "@/queries/copy-trade";
import { SHILLER_QUERY } from "@/queries/payment";
import { useQuery } from "@apollo/client";
import { formattedNumber } from "@/utils/formatNumber";
// import { useFavoriteTraders } from "@/context/AddTradeToFav";
import CopyTradeSkeleton from "@/components/SkeletonLoader/copyTradeSkeleton";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import { GoStarFill } from "react-icons/go";

const Copytrade = () => {
  const { user } = useAuth();

  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<AliceCarousel>(null);
  // const { favoriteTraders, toggleFavoriteTrader } = useFavoriteTraders();
  const [traderToCopy, setTraderToCopy] = useState<IShiller | null>(null);

  const {
    loading: tradesLoading,
    error: tradesError,
    data: tradesData,
    refetch: refetchTrades,
  } = useQuery<{ shillers: IShiller[] }>(SHILLER_QUERY, {
    variables: {},
  });

  useEffect(() => {
    if (tradesLoading) {
      // console.log("Loading trades...");
    } else if (tradesError) {
      // console.error("Error fetching trades:", tradesError);
    } else if (tradesData) {
      // console.log("Fetched trades data:", tradesData.shillers);
    }
  }, [tradesLoading, tradesError, tradesData, refetchTrades, traderToCopy]);

  const onDotClick = useCallback((index: number) => {
    if (carouselRef.current) {
      carouselRef.current.slideTo(index);
    }
  }, []);
  const router = useRouter();

  const traderInfo = [
    {
      text: " I’m all about steady gains and smart risk management. With me, it’s about consistent growth and minimum losses. ",
    },
    {
      text: "My goal is simple: 3% profit per day. I stick to disciplined strategies that deliver consistent results. ",
    },
    {
      text: "With precise technical analysis and high-accuracy predictions, I help you navigate the markets like a pro. ",
    },
    {
      text: "I thrive in volatile markets. If you’re ready to ride the waves of the market, let’s make it happen together!",
    },
    {
      text: "I hunt for opportunities in the markets and deliver consistent short-term results. Join me, and let’s trade like wolves! ",
    },
    {
      text: "I spot opportunities where others don’t.  If you’re ready for smart strategies, you’re in the right place!",
    },
  ];

  const handleCopyClick = (trader: IShiller) => {
    if (!user) {
      setTraderToCopy(trader);
      return;
    }

    router.push({
      pathname: "/copytrading/copytradeSingle",
      query: {
        trader: JSON.stringify(trader),
        maxDrawdown30days: trader.maxDrawdown30days,
      },
    });
  };

  if (tradesLoading) {
    return (
      <div>
        <CopyTradeSkeleton />
      </div>
    );
  }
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
    <Layout>
      <PageContainer>
        <HomeContainer>
          <HomeWrapper>
            <h1>Select a Trader</h1>
            <span className="content">
              Hi there! Swipe through to find and select the perfect
              <br />
              trader for you.
            </span>
            <CarouselContainer>
              <AliceCarousel
                items={tradesData?.shillers?.map((trader: IShiller, index) => (
                  <TradersContiner key={trader.id}>
                    <TopCard>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <ProfileCard>
                          <img
                            src={trader.photo}
                            alt="Random Avatar"
                            style={{
                              width: "52px",
                              height: "52px",
                              borderRadius: "50%",
                            }}
                          />
                        </ProfileCard>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "5px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              gap: "5px",
                              alignItems: "center",
                            }}
                          >  <ProSubTitle>{trader.name}</ProSubTitle>
                          <img
                            src="/verified.svg"
                            alt="verified"
                            style={{
                              height: "15px",
                              width: "15px",
                            }}
                          />

                          </div>
                        
                          <span
                            style={{
                              color: "#BAC2CC",
                              fontSize: "12px",
                              fontWeight: 400,
                              lineHeight: "17.4px",
                            }}
                          >
                            Top trader
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          padding: "12px",
                          background: "#28363D",
                          borderRadius: "16px",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "48px",
                          height: "48px",
                          cursor: "pointer",
                          position: "relative",
                        }}
                        // onClick={() =>
                        //   trader.id && toggleFavoriteTrader(trader.id)
                        // }
                      >
                        {/* {trader.id && favoriteTraders.has(trader.id) ? (
                          <GoStarFill
                            style={{
                              width: "60px",
                              height: "60px",
                              color: "#FFE24D",
                            }}
                          />
                        ) : (
                          <GoStar
                            style={{
                              width: "60px",
                              height: "60px",
                              color: "#FFE24D",
                            }}
                          />
                        )} */}
                        <GoStarFill
                          style={{
                            width: "60px",
                            height: "60px",
                            color: "#FFE24D",
                          }}
                        />
                      </div>
                    </TopCard>
                    <div
                      style={{
                        color: "#BAC2CC",
                        fontWeight: 400,
                        fontSize: "13px",
                        width: "100%",
                        lineHeight: "20px",
                        display: "inline-block",
                      }}
                    >
                      <span>
                        {traderInfo.length < index
                          ? traderInfo[index - 1].text
                          : traderInfo[index].text}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        width: "100%",
                        height: "180px",
                        borderRadius: "17px",
                        background: "#28363D",
                        padding: "23px 28px 23px 27px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          width: "100%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: "4px",
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#BAC2CC",
                            }}
                          >
                            Win rate
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "28px",
                              color: "#28A470",
                              lineHeight: "35px",
                            }}
                          >
                            {formattedNumber(
                              Number(trader.winPercentage! || 0)
                            )}
                            %
                          </span>
                        </div>
                        <div>
                          <Image
                            src="/home/Graph.png"
                            alt="graph"
                            height={46}
                            width={112}
                          />
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          width: "100%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: "4px",
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#BAC2CC",
                            }}
                          >
                            Net Copy Amnt
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#FFFFFF",
                              lineHeight: "20.83px",
                            }}
                          >
                            $&nbsp;
                            {formattedNumber(Number(trader.avgVolume! || 0))}
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-end",
                            gap: "4px",
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#BAC2CC",
                            }}
                          >
                            Win Count
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#FFFFFF",
                              lineHeight: "20.83px",
                            }}
                          >
                            {trader.winCount! || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "90%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "1px",
                            alignItems: "center",
                          }}
                        >
                          <Image
                            src="/home/level.svg"
                            alt="level"
                            width={60}
                            height={30}
                          />
                          <div
                            style={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "12px",
                              color: "#FFFFFF",
                              alignItems: "center",
                              textAlign: "center",
                            }}
                          >
                            Risk Level
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            width: "100px",
                            alignItems: "center",
                            gap: "3px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              padding: "5px",
                              gap: "6px",
                              alignItems: "center",
                              background: "#28363D",
                              borderRadius: "34px",
                              color: "#BAC2CC",
                              fontWeight: 500,
                              fontSize: "12px",
                            }}
                          >
                            <Image
                              src="/home/clock.svg"
                              height={10}
                              width={10}
                              alt="clock"
                            />
                            3 days
                          </div>

                          <div
                            style={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "12px",
                              color: "#FFFFFF",
                              alignItems: "center",
                              textAlign: "center",
                            }}
                          >
                            Duration
                          </div>
                        </div>{" "}
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            width: "100px",
                            alignItems: "center",
                          }}
                        >
                          <Image
                            src="/home/group.svg"
                            alt="level"
                            width={60}
                            height={30}
                          />
                          <div
                            style={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "12px",
                              color: "#FFFFFF",
                              alignItems: "center",
                              textAlign: "center",
                            }}
                          >
                            Pairs
                          </div>
                        </div>
                      </div>
                    </div>
                    <YellowButton
                      onClick={() => {
                        handleCopyClick(trader);
                      }}
                    >
                      Copy
                    </YellowButton>
                  </TradersContiner>
                ))}
                responsive={{
                  0: { items: 1 },
                  300: { items: 1 },
                  375: { items: 1 },
                  400: { items: 1 },
                }}
                disableDotsControls
                infinite
                // autoPlay
                autoPlayInterval={6000}
                disableButtonsControls
                mouseTracking
                onSlideChanged={(event) => {
                  const correctIndex = tradesData?.shillers
                    ? event.item % tradesData.shillers.length
                    : 0;
                  setActiveIndex(correctIndex);
                }}
                ref={carouselRef}
              />
              <CarouselCustomDots
                itemsCount={tradesData?.shillers?.length || 0}
                onDotClick={onDotClick}
                activeIndex={activeIndex}
              />
            </CarouselContainer>
          </HomeWrapper>
        </HomeContainer>
      </PageContainer>
    </Layout>
  );
};

export default Copytrade;
