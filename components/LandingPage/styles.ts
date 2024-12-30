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

  @media (min-width: 600px) {
    width: 400px;
  }

  /* @media screen and (max-width: 768px) {
    padding-bottom: 100px;
  } */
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

export const CardImage = styled.div`
  width: 100%;
  height: 400px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 400px;
    background-image: url("/lading_img.png");
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 1;
  }

  @media (max-height: 800px) {
    height: 380px;

    /* &::before {
      top: -80px;
    } */
  }
`;

export const TextSection = styled.div`
  margin-top: 40px;
  padding: 0 24px;
  text-align: center;
  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 20%;
    transform: translate(-50%, -50%);
    width: 230px;
    height: 200px;
    background: radial-gradient(
      circle at center,
      rgba(214, 252, 62, 0.2) 0%,
      rgba(214, 252, 62, 0.1) 30%,
      rgba(214, 252, 62, 0) 70%
    );
    pointer-events: none;
    z-index: -1;
  }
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

export const StyleLearnMoreLinkWrapper = styled.div`
  text-align: center;
  line-height: 15.62px;
  margin-top: 10px;
  a {
    color: "#BAC2CC";
    font-family: "DM Sans";
    font-size: 12px;
    font-weight: 400;
    text-align: center;
    width: 100%;
    text-decoration: underline;
  }
`;

export const IntroBottomLinkContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 20px;
  gap: 20px;
  p,
  a {
    color: "#BAC2CC";
    font-family: "DM Sans";
    font-size: 10px;
    font-weight: 400;
    text-align: center;
  }

  @media screen and (max-width: 768px) {
    padding-bottom: 100px;
  }
`;
