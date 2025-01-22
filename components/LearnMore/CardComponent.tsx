import React from "react";
import {
  BottomItemContainer,
  CardMainContainer,
  InfoImageContainer,
  SubTextWrapper,
} from "./CardComponentStyle";
import { Ring1, Ring2 } from "../LandingPage/styles";
import { useRouter } from "next/router";

const CardComponent = ({
  title,
  des,
  img,
  points,
  onSkipClick,
}: {
  title: string;
  des: string;
  img: string;
  points: string[];
  onSkipClick: () => void;
}) => {
  const router = useRouter();
  return (
    <CardMainContainer>
      <InfoImageContainer $dynamicImage={img}>
        <Ring1 src="/ring1.png" alt="Decorative ring 1" />
        <Ring2 src="/ring2.png" alt="Decorative ring 1" />
      </InfoImageContainer>
      <BottomItemContainer>
        <h2>{title}</h2>
        <SubTextWrapper>
          <p>{des}</p>
          <ul>
            {points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </SubTextWrapper>
        <button onClick={onSkipClick}>skip</button>
      </BottomItemContainer>
    </CardMainContainer>
  );
};

export default CardComponent;
