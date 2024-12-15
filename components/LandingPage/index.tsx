
import { CardImage, Container, Ellipse, Ring1, Ring2, Subtitle, TextSection, Title, UnderlinedWord } from './styles';

const LandingPage = () => {
  return (
    <Container>
      <Ellipse />
      <Ring1 src="/ring1.png" alt="Decorative ring 1" />
      <Ring2 src="/ring2.png" alt="Decorative ring 1" />
      <CardImage
        src="/card.png"
        alt="Wallet with credit card and bitcoin coins"
      />
      <TextSection>
        <Title>
          Make <UnderlinedWord>Money</UnderlinedWord>
          <span>Copying Experts</span>
        </Title>
        <Subtitle>
          You don't need extensive knowledge - just follow and copy Trading Pros
        </Subtitle>
      </TextSection>
    </Container>
  );
};

export default LandingPage;