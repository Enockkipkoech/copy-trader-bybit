// components/LandingPage/styles.ts
import styled from "styled-components";

export const Container = styled.div`
  min-height: 100dvh;
  min-height: 100vh;
  width: 100%;
  position: relative;
  overflow: hidden;
  background: rgba(27, 38, 44, 1);

  > * {
    position: relative;
    z-index: 2;
  }

  @supports not (height: 100dvh) {
    height: 100vh;
  }
    
  @media (min-width: 600px) {
    width: 400px;
  }  
    
  @media screen and (max-width: 768px) {
    padding-bottom: 100px;
  }
`;

export const Ring1 = styled.img`
  position: absolute;
  width: auto;
  height: 254px;
  top: 28px;
  left: 0px;
  z-index: 1;
`;

export const Ring2 = styled.img`
  position: absolute;
  width: auto;
  height: 225.89px;
  top: 240px;
  right: 0px;
  z-index: 1;
`;

export const Ellipse = styled.div`
  position: absolute;
  width: 542.32px;
  height: 220.95px;
  top: 251.86px;
  left: -115px;
  background: radial-gradient(
    ellipse at center,
    rgba(214, 252, 62, 1) 0%,
    rgba(214, 252, 62, 0) 70%
  );
  transform: rotate(-22.88deg);
  backdrop-filter: blur(200px);
  border-radius: 50%;
  z-index: 1;
`;

export const CardImage = styled.img`
  width: 344px;
  height: auto;
  margin: 0 auto;
  padding-top: 181.44px;
  transform: rotate(-15deg);
`;

export const TextSection = styled.div`
  margin-top: 40px;
  padding: 0 24px;
`;

export const Title = styled.h1`
  color: #ffffff;
  font-family: "Inter", sans-serif;
  font-size: 40px;
  font-weight: 700;
  line-height: 52px;
  margin: 0;

  span.experts {
    display: block;
  }
`;

export const MoneyText = styled.span`
  position: relative;
  display: inline-block;
  margin-left: 8px;
`;

export const Underline = styled.img`
  position: absolute;
  bottom: -8px;
  left: 0;
  max-width: 108px;
  width: 100%;
  height: auto;
`;

export const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 16px;
  line-height: 20.8px;
  font-family: "Inter", sans-serif;
  margin-top: 24px;
  // max-width: 380px;
`;
