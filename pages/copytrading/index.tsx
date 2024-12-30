import React, { useCallback, useEffect, useRef, useState } from "react";

// import { useRouter } from "next/router";
import Image from "next/image";
// import setting from "../../public/home/setting.svg";
import "react-alice-carousel/lib/alice-carousel.css";
import AliceCarousel from "react-alice-carousel";
import { YellowButton } from "@/components/common/common-styles";
import { PageContainer } from "@/components/Wallet/styles";
import Layout from "@/components/Layout";
import { useRouter } from "next/router";
import Cookies from "js-cookie";

import {
  CarouselCustomDotsContainer,
  HomeContainer,
  HomeWrapper,
  CarouselContainer,
  TradersContiner,
  TopCard,
  ProfileCard,
  ProSubTitle
} from "@/components/copytrading/styles";
import { IShiller } from "@/queries/copy-trade";
import { SHILLER_QUERY } from "@/queries/payment";
import { useQuery } from "@apollo/client";
import { formattedNumber } from "@/utils/formatNumber";

const Copytrade = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<AliceCarousel>(null);
  //   const [likedTraders, setLikedTraders] = useState(() => {
  //     const savedLikes = localStorage.getItem("likedTraders");
  //     return savedLikes ? JSON.parse(savedLikes) : {};
  //   });
  // const [selectedTrader, setSelectedTrader] = useState<IShiller | null>(null);
  const [traderToCopy, setTraderToCopy] = useState<IShiller | null>(null);

  const user_id = Cookies.get("token");
  const {
    loading: tradesLoading,
    error: tradesError,
    data: tradesData,
    refetch: refetchTrades
  } = useQuery<{ shillers: IShiller[] }>(SHILLER_QUERY, {
    variables: {}
  });

  console.log("traderToCopy", traderToCopy);
  useEffect(() => {
    if (tradesLoading) {
      console.log("Loading trades...");
    } else if (tradesError) {
      console.error("Error fetching trades:", tradesError);
    } else if (tradesData) {
      console.log("Fetched trades data:", tradesData.shillers);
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
      text1: "Greetings Champion! 🏆",
      text2:
        " I’m all about steady gains and smart risk management. With me, it’s about consistent growth and minimum losses. "
    },
    {
      text1: "Hey Buddy! 🤗",
      text2:
        "My goal is simple: 3% profit per day. I stick to disciplined strategies that deliver consistent results. "
    },
    {
      text1: "Hello Partner!🤝",
      text2:
        "With precise technical analysis and high-accuracy predictions, I help you navigate the markets like a pro. "
    },
    {
      text1: "Welcome Aboard!🌟",
      text2:
        "I thrive in volatile markets. If you’re ready to ride the waves of the market, let’s make it happen together!"
    },
    {
      text1: "Hello Legend! 👑",
      text2:
        "I hunt for opportunities in the markets and deliver consistent short-term results. Join me, and let’s trade like wolves! "
    },
    {
      text1: "Let's Crush It!🔥",
      text2:
        "I spot opportunities where others don’t.  If you’re ready for smart strategies, you’re in the right place!"
    }
  ];

  const handleCopyClick = (trader: IShiller) => {
    if (!user_id) {
      setTraderToCopy(trader);
      return;
    }

    router.push({
      pathname: "/copytrading/copytradeSingle",
      query: {
        trader: JSON.stringify(trader),
        maxDrawdown30days: trader.maxDrawdown30days
      }
    });
  };

  //   useEffect(() => {
  //     // Save the likedTraders state to localStorage whenever it changes
  //     if (typeof window !== "undefined") {
  //       localStorage.setItem("likedTraders", JSON.stringify(likedTraders));
  //     }
  //   }, [likedTraders]);

  //   const toggleLike = (traderId: any) => {
  //     setLikedTraders((prev: any) => {
  //       const updatedLikes = { ...prev };

  //       if (updatedLikes[traderId]) {
  //         delete updatedLikes[traderId];
  //         toast.success("Trader unliked successfully");
  //       } else {
  //         updatedLikes[traderId] = true;
  //         toast.success("Trader liked successfully");
  //       }

  //       localStorage.setItem("likedTraders", JSON.stringify(updatedLikes));
  //       return updatedLikes;
  //     });
  //   };

  const CarouselCustomDots = ({
    itemsCount,
    activeIndex,
    onDotClick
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
            {/* <div className="setting">
            <Image src={setting} alt="setting" width={26} height={26} />
          </div> */}
            <CarouselContainer>
              <AliceCarousel
                items={tradesData?.shillers?.map((trader: IShiller, index) => (
                  <TradersContiner key={trader.id}>
                    <TopCard>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "center"
                        }}
                      >
                        <ProfileCard>
                          <img
                            src={trader.photo}
                            alt="Random Avatar"
                            style={{
                              width: "52px",
                              height: "52px",
                              borderRadius: "50%"
                            }}
                          />
                        </ProfileCard>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "5px"
                          }}
                        >
                          <ProSubTitle>{trader.name}</ProSubTitle>
                          <span
                            style={{
                              color: "#BAC2CC",
                              //   fontFamily: "DM Sans",
                              fontSize: "12px",
                              fontWeight: 400,
                              lineHeight: "17.4px"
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
                          position: "relative"
                        }}
                      >
                        {/* {trader.id && likedTraders[trader.id] ? (
                          <FcLike
                            style={{
                              width: "60px",
                              height: "60px"
                            }}
                          />
                        ) : (
                          <Image
                            src="/home/star.svg"
                            alt="Liked"
                            width={24}
                            height={24}
                          />
                        )} */}
                        <Image
                          src="/home/star.svg"
                          alt="Liked"
                          width={24}
                          height={24}
                        />
                      </div>
                    </TopCard>
                    <div
                      style={{
                        color: "#BAC2CC",
                        fontFamily: "DM Sans",
                        fontWeight: 400,
                        fontSize: "13px",
                        // display: "flex",
                        width: "100%",
                        lineHeight: "20px",
                        display: "inline-block"
                      }}
                    >
                      <span>
                        {" "}
                        {traderInfo.length < index
                          ? traderInfo[index - 1].text1
                          : traderInfo[index].text1}
                      </span>
                      <br />
                      <span>
                        {traderInfo.length < index
                          ? traderInfo[index - 1].text2
                          : traderInfo[index].text2}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        // gap: "23px",
                        width: "100%",
                        height: "180px",
                        borderRadius: "17px",
                        background: "#28363D",
                        padding: "23px 28px 23px 27px"
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          width: "100%"
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: "4px"
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#BAC2CC",
                              fontFamily: "DM Sans"
                            }}
                          >
                            Win rate
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "28px",
                              color: "#28A470",
                              lineHeight: "35px"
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
                          width: "100%"
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: "4px"
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#BAC2CC",
                              fontFamily: "DM Sans"
                            }}
                          >
                            Net Copy Amnt
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#FFFFFF",
                              lineHeight: "20.83px"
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
                            gap: "4px"
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#BAC2CC",
                              fontFamily: "DM Sans"
                            }}
                          >
                            Win Count
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#FFFFFF",
                              lineHeight: "20.83px"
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
                        width: "100%"
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "90%"
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "1px",
                            alignItems: "center"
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
                              //   fontFamily: "DM Sans",
                              alignItems: "center",
                              textAlign: "center"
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
                            gap: "3px"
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
                              fontSize: "12px"
                              //   fontFamily: "DM Sans"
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
                              fontFamily: "DM Sans",
                              alignItems: "center",
                              textAlign: "center"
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
                            alignItems: "center"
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
                              //   fontFamily: "DM Sans",
                              alignItems: "center",
                              textAlign: "center"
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
                  400: { items: 1 }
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
