import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  HeaderContainer,
  HeaderRight,
  IconButton,
  PageContainer
} from "../Wallet/styles";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CopyButton,
  Home,
  HomeContainer,
  HomeWrapper,
  ProfileCard,
  ProSubTitle,
  TopCard,
  TradersContiner
} from "./styles";

import { HiOutlineUser } from "react-icons/hi";
import { IoChevronBackOutline, IoNotificationsOutline } from "react-icons/io5";
import { useRouter } from "next/router";
import Image from "next/image";
import setting from "../../public/home/setting.svg";
import "react-alice-carousel/lib/alice-carousel.css";
import AliceCarousel from "react-alice-carousel";
import toast from "react-hot-toast";
import { AvatarGenerator } from "random-avatar-generator";
import { FcLike } from "react-icons/fc";

const generator = new AvatarGenerator();

const HomePage = () => {
  //   const [avatar, setAvatar] = useState<string>(
  //     generator.generateRandomAvatar()
  //   );
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<AliceCarousel>(null);
  //   const [likedTraders, setLikedTraders] = useState(() => {
  //     const savedLikes = localStorage.getItem("likedTraders");
  //     return savedLikes ? JSON.parse(savedLikes) : {};
  //   });

  const traders = [
    { id: 1, name: "Hillary", winrate: "90.11%", leverage: 3, duration: 14 },
    { id: 2, name: "Ken", winrate: "90%", leverage: 3, duration: 14 },
    { id: 3, name: "Samu", winrate: "90%", leverage: 3, duration: 14 },
    { id: 4, name: "Owen", winrate: "90%", leverage: 3, duration: 14 }
  ];
  const router = useRouter();
  const onDotClick = useCallback((index: number) => {
    if (carouselRef.current) {
      carouselRef.current.slideTo(index);
    }
  }, []);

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
    <PageContainer>
      <HomeContainer>
        <HeaderContainer>
          <IconButton onClick={() => router.back()}>
            <IoChevronBackOutline size={22} />
          </IconButton>
          <HeaderRight>
            <IconButton>
              <IoNotificationsOutline size={22} />
            </IconButton>
            <IconButton>
              <HiOutlineUser size={22} />
            </IconButton>
          </HeaderRight>
        </HeaderContainer>
        <Home>
          <HomeWrapper>
            <h1>Select a Trader</h1>
            <div className="setting">
              <Image src={setting} alt="setting" width={26} height={26} />
            </div>
            <CarouselContainer>
              <AliceCarousel
                items={traders.map((trader) => (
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
                            src={generator.generateRandomAvatar()}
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
                        // onClick={() => toggleLike(trader.id)}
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
                    <span
                      style={{
                        color: "#BAC2CC",
                        // fontFamily: "DM Sans",
                        fontWeight: 400,
                        fontSize: "14px",
                        display: "flex",
                        width: "80%",
                        lineHeight: "20px"
                      }}
                    >
                      Hey buddy!
                      <br /> I’m a professional trader. Follow and do what I do
                      to make money.
                    </span>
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
                              color: "#BAC2CC"
                              // fontFamily: "DM Sans",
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
                            {trader.winrate}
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
                              color: "#BAC2CC"
                              // fontFamily: "DM Sans",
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
                            43,000.55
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
                              color: "#BAC2CC"
                              // fontFamily: "DM Sans",
                            }}
                          >
                            Leverage
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#FFFFFF",
                              lineHeight: "20.83px"
                            }}
                          >
                            4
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
                            {trader.duration} days
                          </div>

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
                    <CopyButton>Copy</CopyButton>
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
                  const correctIndex = event.item % traders.length;
                  setActiveIndex(correctIndex);
                }}
                ref={carouselRef}
              />
              <CarouselCustomDots
                itemsCount={traders.length}
                onDotClick={onDotClick}
                activeIndex={activeIndex}
              />
            </CarouselContainer>
          </HomeWrapper>
        </Home>
      </HomeContainer>
    </PageContainer>
  );
};

export default HomePage;
