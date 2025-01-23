import styled from "styled-components";

export const CopyTradingContainer = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  height: "auto",
}));

export const CopyTradingFlexColumn = styled("div")(({}) => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  boxSizing: "border-box",
}));

export const CheckBoxContainer = styled.input`
  appearance: none;
  width: 1.15em;
  height: 1.15em;
  border: 0.15em solid #bac2cc;
  border-radius: 0.15em;
  background-color: inherit;
  margin: 0;
  cursor: pointer;

  /* :checked styles */
  &:checked {
    background-color: ${(props) => props.theme.colors.primary};
    border-color: ${(props) => props.theme.colors.primary};
  }

  /* :disabled styles */
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  position: relative;
  height: auto;
  width: 100% !important;
`;
export const HomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  position: relative;
  width: 100%;
  height: auto;

  h1 {
    font-size: 20px;
    font-family: "DM Sans";
    font-weight: 700;
    color: #ffffff;
    text-align: start;
    width: 100%;
  }
  ,
  .content {
    color: #bac2cc;
    font-family: "DM Sans";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    width: 100%;
    line-height: 20px;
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
  justify-content: center;
  height: 100%;
  position: relative;
  overflow-y: hidden;
  overflow-x: auto;
  z-index: 1;
  /* top: 14px; */
  padding: 0 0 30px 0;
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
  left: calc(50%);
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
      background: #D6FC3E;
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
