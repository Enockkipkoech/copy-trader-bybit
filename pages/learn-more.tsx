import { Container } from "@/components/LandingPage/styles";
import CardComponent from "@/components/LearnMore/CardComponent";
import { CarouselWrapper } from "@/components/LearnMore/CardComponentStyle";
import { useRouter } from "next/router";
import React, { useRef } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

const dataList = [
  {
    title: "Step 1: Choose Your Trading Hero",
    des: "Browse the Dollars App trader leaderboard to find top-performing traders.",
    img: "/select_trader.png",
    points: [
      "Review their trading records, win rates, and risk levels.",
      "Use performance data to pick a trader whose strategy aligns with your risk appetite and financial objectives.",
    ],
  },
  {
    title: "Step 2: Set Your Trading Preferences",
    des: "Customize your copy trading settings to suit your needs.",
    img: "/trade_summery.png",
    points: [
      "Customize risk settings based on your goals.",
      "Choose the leverage amount you’re comfortable with & allocate funds.",
    ],
  },
  {
    title: "Step 3: Deposit Funds",
    des: "Before starting, ensure your wallet is funded:",
    img: "/wallet.png",
    points: [
      "Deposit your funds exclusively through the Binance Smart Chain (BSC) network using any compatible platform. (Load at least $35).",
      "Confirm the deposit in your Dollars App wallet to activate your copy trading session.",
    ],
  },
  {
    title: "Step 4: Start Copy Trading!",
    des: "You’re now ready to start!",
    img: "/copy_trading.png",
    points: [
      "Confirm settings & click “Start Copying”.",
      "Dollars App will immediately begin mirroring your chosen trader’s strategies in real-time.",
      "Track your trades on the My trades tab, which shows open positions, risk exposure, and overall performance.",
    ],
  },
  {
    title: "Step 5: Stay in the Loop",
    des: "Track your trades with ease:",
    img: "/my_trade.png",
    points: [
      "Get instant notifications when your copy trading session starts and ends.",
      "Monitor live updates, including profits and trader performance, in the app’s My Trades tab.",
      "Use these insights to refine your future copy trading strategies.",
    ],
  },
];

const LearnMore = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const carouselRef = useRef<AliceCarousel | null>(null);

  const changeIndex = (index: number) => {
    console.log(index);
    if (index >= dataList.length) {
      return router.push("/");
    }
    setCurrentIndex(index);
    carouselRef.current?.slideTo(index);
  };
  return (
    <Container>
      <CarouselWrapper>
        <AliceCarousel
          ref={carouselRef}
          // autoPlay
          // autoPlayInterval={3000}
          // infinite
          activeIndex={currentIndex}
          onSlideChanged={(e) => changeIndex(e.item)}
          mouseTracking
          disableButtonsControls
          responsive={{
            0: { items: 1 },
            1024: { items: 1 },
          }}
          renderDotsItem={({ isActive }) => (
            <div
              style={{
                width: 50,
                height: 4,
                borderRadius: 2,
                background: isActive ? "#D6FC3E" : "#FFFFFF",
                margin: "0 4px",
                transition: "all 0.3s ease",
              }}
            />
          )}
          items={dataList.map((item, index) => (
            <CardComponent
              key={index}
              title={item.title}
              des={item.des}
              img={item.img}
              points={item.points}
              onSkipClick={() => changeIndex(currentIndex + 1)}
            />
          ))}
        />
      </CarouselWrapper>
    </Container>
  );
};

export default LearnMore;
