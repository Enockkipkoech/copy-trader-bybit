import { useMediaQuery } from "react-responsive";
import { Slider } from "@/components/slider";
import { NextPage } from "next";
import styled from "styled-components";
import { useEffect } from "react";

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  margin: 0;
  padding: 0;
  overflow: hidden;
`;

const StyledIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
`;

const slides = [
  {
    id: "1",
    image: "/circular-icons.svg",
    title: "Make <span>Money</span> Copying Experts",
    text: "You don't need extensive knowledge - just follow and copy Trading Pros",
  },
  {
    id: "2",
    image: "/wallet-card.svg",
    title: "Smart <span>Trading</span> Made Simple",
    text: "No Complex Analysis Needed, Get Consistent Returns",
  },
  {
    id: "3",
    image: "/trading.svg",
    title: "Grow <span>Your</span> Portfolio",
    text: "Start Any Amount, Scale with Confidence",
  },
];

const OnboardingPage: NextPage = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const environment = process.env.NEXT_PUBLIC_ENV;

  useEffect(() => {
    if (!isMobile && environment === "production") {
      window.location.replace(
        "https://dollarsapp.ai/?utm_source=api.dollarsapp.ai"
      );
    }
  }, [isMobile, environment]);

  return (isMobile && environment === "production") ||
    (!isMobile && environment !== "production") ? (
    <Slider slides={slides} />
  ) : (
    <Container>
      <StyledIframe src="https://dollarsapp.ai/" />
    </Container>
  );
};

export default OnboardingPage;
