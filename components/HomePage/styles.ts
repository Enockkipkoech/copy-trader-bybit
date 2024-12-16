import styled from "styled-components";

export const HomeContainer = styled.div`
  width: 100%;
  height: 100dvh;
  max-width: 480px; // Common mobile breakpoint
  background: #1b262c;
  position: relative;
  display: flex;
  flex-direction: column;

  @supports not (height: 100dvh) {
    height: 100vh;
  }

  @media (min-width: 481px) {
    height: 100%;
    max-height: 844px; // Common mobile height
    border-radius: 20px;
    margin: 20px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
    height: 100dvh;
  }
`;
export const Home = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  position: relative;
  width: 100%;
  height: auto;
`;
export const HomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  position: relative;
  width: 92%;
  height: auto;

  h1 {
    font-size: 16px;
    /* font-family: 'DM Sans'; */
    font-weight: 700;
    color: #ffffff;
    text-align: center;
  }

  .setting {
    position: absolute;
    right: 0;
    cursor: pointer;
    top: -3px;
  }
`;

export const CarouselContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  position: relative;
  overflow-y: hidden;
  overflow-x: auto;
  z-index: 1;
  /* top: 14px; */
  padding: 0 0 20px 0;
  width: 100%;
  margin: 0;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const CarouselCustomDotsContainer = styled.div`
  display: flex;
  align-items: center;
  position: absolute;
  left: calc(50% - 40px);
  transform: translateX(-50%);
  bottom: 10px;
  z-index: 1;

  .carousel_customDots__button {
    padding: 5px 2.5px;
    cursor: pointer;
  }

  .carousel_customDots {
    position: relative;
    display: flex;
    height: 8px;
    width: 8px;
    border-radius: 50%;
    background: var(--Grayscale-500, #a6a6a6);
    z-index: 2;
    top: 15px;

    &.active {
      background: #2b2b33;
      height: 8px;
      width: 20px;
      border-radius: 24px;
    }
  }
`;

export const TradersContiner = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  height: auto;
  padding: 15px;
  border-radius: 24px;
  background: #222e34;
`;

export const TopCard = styled.div`
  display: flex;
  padding: 4px 10px;
  justify-content: space-between;
  gap: 5px;
  align-items: center;
  width: 100%;
`;

export const ProfileCard = styled.div`
  display: flex;
  overflow: hidden;
  border-radius: 50%;
`;

export const ProSubTitle = styled.div`
  display: flex;
  /* font-family: 'DM Sans'; */
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  max-width: 120px;
  text-transform: capitalize;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DetailedContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  height: auto;
  padding: 0 10px;
`;

export const CopyButton = styled.button`
  display: flex;
  width: 100%;
  height: 50px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  background: #d6fc3e;
  color: #131316;
  /* font-family: 'DM Sans'; */
  font-size: 14px;
  font-weight: 700;
  text-transform: none;
  border: none;
  cursor: pointer;

  /* on hover */
  &:hover {
    background: #b4d831;
  }
`;
