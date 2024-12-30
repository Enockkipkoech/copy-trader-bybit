import Link from "next/link";
import SwipeButton from "../SwipeButton";
import {
  CardImage,
  Container,
  IntroBottomLinkContainer,
  MoneyText,
  StyleLearnMoreLinkWrapper,
  Subtitle,
  TextSection,
  Title,
  Underline,
} from "./styles";

const LandingPage = () => {
  return (
    <Container>
      {/* <Ring1 src="/ring1.png" alt="Decorative ring 1" />
      <Ring2 src="/ring2.png" alt="Decorative ring 1" /> */}
      <CardImage />
      <TextSection>
        <Title>
          Make
          <MoneyText>
            Money
            <Underline src="/Vector.svg" alt="" />
          </MoneyText>
          <span className="experts">Copying Experts</span>
        </Title>
        <Subtitle>
          You don&apos;t need extensive knowledge, Just follow and copy our
          Trading pros
        </Subtitle>
      </TextSection>
      <SwipeButton />
      <StyleLearnMoreLinkWrapper>
        <Link href={"/learn-more"}> Learn More about Dollars App</Link>
      </StyleLearnMoreLinkWrapper>
      <IntroBottomLinkContainer>
        <p>© 2024 Dollar App</p>
        <Link href={"#"}>Privacy</Link>
        <Link href={"#"}>Cookies</Link>
        <Link href={"#"}>Terms</Link>
      </IntroBottomLinkContainer>
    </Container>
  );
};

export default LandingPage;
