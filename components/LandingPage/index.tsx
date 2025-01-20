import Link from "next/link";
import SwipeButton from "../SwipeButton";
import {
  CardImage,
  Container,
  // IntroBottomLinkContainer,
  MoneyText,
  StyleLearnMoreLinkWrapper,
  Subtitle,
  TextSection,
  Title,
  Underline,
} from "./styles";
// import CookieModal from "../Modals/cookiesModal";
// import PrivacyModal from "../Modals/privacyModal";
// import TermsModal from "../Modals/termsModal";
// import { useState } from "react";

const LandingPage = () => {
  // const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  // const [isCookieOpen, setIsCookieOpen] = useState(false);
  // const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);

  return (
    <>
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
        {/* <IntroBottomLinkContainer>
          <p>© 2024 Dollar App</p>
          <button
            onClick={() => setIsPrivacyModalOpen(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              font: "inherit",
              textDecoration: "none",
              color: "#BAC2CC",
              fontFamily: "DM Sans",
              fontSize: "10px",
              fontWeight: "400",
              textAlign: "center",
            }}
          >
            Privacy
          </button>
          <button
            onClick={() => setIsCookieOpen(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              font: "inherit",
              textDecoration: "none",
              color: "#BAC2CC",
              fontFamily: "DM Sans",
              fontSize: "10px",
              fontWeight: "400",
              textAlign: "center",
            }}
          >
            Cookies
          </button>
          <button
            onClick={() => setIsTokenModalOpen(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              font: "inherit",
              textDecoration: "none",
              color: "#BAC2CC",
              fontFamily: "DM Sans",
              fontSize: "10px",
              fontWeight: "400",
              textAlign: "center",
            }}
          >
            Terms
          </button>
        </IntroBottomLinkContainer> */}
      </Container>
      {/* <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />
      <CookieModal
        isOpen={isCookieOpen}
        onClose={() => setIsCookieOpen(false)}
      />
      <TermsModal
        isOpen={isTokenModalOpen}
        onClose={() => setIsTokenModalOpen(false)}
      /> */}
    </>
  );
};

export default LandingPage;
