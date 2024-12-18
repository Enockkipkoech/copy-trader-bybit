import SwipeButton from "../SwipeButton";
import {
  CardImage,
  Container,
  MoneyText,
  Ring1,
  Ring2,
  Subtitle,
  TextSection,
  Title,
  Underline,
} from "./styles";

const LandingPage = () => {
  return (
    <Container>
      <Ring1 src="/ring1.png" alt="Decorative ring 1" />
      <Ring2 src="/ring2.png" alt="Decorative ring 1" />
      <CardImage />
      <TextSection>
        <Title>
          Make{" "}
          <MoneyText>
            Money
            <Underline src="/Vector.svg" alt="" />
          </MoneyText>
          <span className="experts">Copying Experts</span>
        </Title>
        <Subtitle>
          You don&#39;t need extensive knowledge - just follow and copy Trading Pros
        </Subtitle>
      </TextSection>
      <SwipeButton />
    </Container>
  );
};

export default LandingPage;
