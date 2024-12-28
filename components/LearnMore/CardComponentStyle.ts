import styled from "styled-components";

export const CarouselWrapper = styled.div`
  height: 100dvh;
  background: #212e36;
  .alice-carousel__dots {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }

  @media screen and (max-width: 768px) {
    .alice-carousel__wrapper {
      width: 100vw;
    }
  }
`;

export const BottomItemContainer = styled.div`
  background: #212e36;
  padding: 35px 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  height: 40vh;
  min-height: 300px;
  h2 {
    font-family: "DM Sans";
    font-size: 16px;
    font-weight: 700;
    color: #ffffff;
  }
  button {
    width: 100%;
    height: 50px;
    background: #d6fc3e;
    font-family: "DM Sans";
    font-size: 14px;
    font-weight: 700;
    color: #131316;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    margin: auto;
  }
`;

export const SubTextWrapper = styled.div`
  p {
    font-family: "DM Sans";
    font-size: 12px;
    font-weight: 400;
    color: #ffffff99;
    line-height: 18px;
  }
  ul {
    font-family: "DM Sans";
    font-size: 12px;
    font-weight: 400;
    color: #ffffff99;
    line-height: 18px;
    list-style-type: disc;
    list-style-position: inside;
    padding-left: 0;
    margin-left: 0;
  }
  li {
    position: relative;
    padding-left: 20px;
    text-indent: -20px;
    margin-bottom: 4px;

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

export const InfoImageContainer = styled.div<{ $dynamicImage: string }>`
  height: 100%;
  min-height: 60vh;
  background-image: url("/info_bg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 500px;
    height: 330px;
    background-image: url(${(props) => props.$dynamicImage});
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 2;
  }
`;

export const CardMainContainer = styled.div`
  height: 100%;
  background: #212e36;
`;
