import React from "react";
import styled from "styled-components";
import { useRouter } from "next/router";
import { PolicyContent } from "@/types/policy";
import { BsArrowLeft } from "react-icons/bs";

const PolicyContainer = styled.div`
  max-width: 425px;
  background-color: #1b262c;
  color: #ffffff;
  min-height: 100vh;
  padding: 10px;
  position: relative;
`;

const Header = styled.div`
  padding: 16px 0;
`;

const BackButton = styled.button`
  all: unset;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #222e34;
  color: #ffffff;
  font-size: 24px;
  cursor: pointer;
  border-radius: 50%;
  width: 45px;
  height: 45px;
  svg {
    width: 25px;
    height: 25px;
  }
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
  margin: 20px 0;
`;

const LastUpdated = styled.p`
  color: #8a8a8a;
  font-size: 14px;
  margin-bottom: 20px;
`;

const Content = styled.div`
  margin-bottom: 80px;
`;

const Section = styled.div`
  margin-bottom: 24px;
`;

const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #ffffff;
`;

const Text = styled.p`
  color: #8a8a8a;
  font-size: 16px;
  line-height: 1.5;
  margin-bottom: 16px;
`;

const ContactLink = styled.a`
  color: #d6fc3e;
  text-decoration: none;
  transition: opacity 0.2s;
  span {
    color: #fff;
  }
  &:hover {
    opacity: 0.8;
  }
`;

const ContactContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

interface PolicyComponentProps extends PolicyContent {
  onAccept: () => void;
  onDecline: () => void;
}

const renderContactLinks = (content: string) => {
  const emailMatch = content.match(/Email: ([^\s]+@[^\s]+\.[^\s]+)/);
  const phoneMatch = content.match(/Phone: (\+\d+)/);
  const addressMatch = content.match(/Address: ([^.]+)/);

  if (emailMatch || phoneMatch || addressMatch) {
    return (
      <ContactContainer>
        {emailMatch && (
          <ContactLink href={`mailto:${emailMatch[1]}`}>
            <span>Email:</span> {emailMatch[1]}
          </ContactLink>
        )}
        {phoneMatch && (
          <ContactLink href={`tel:${phoneMatch[1]}`}>
            <span>Phone:</span> {phoneMatch[1]}
          </ContactLink>
        )}
        {addressMatch && (
          <ContactLink
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              addressMatch[1]
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Address:</span> {addressMatch[1]}
          </ContactLink>
        )}
      </ContactContainer>
    );
  }
  return <Text>{content}</Text>;
};

const renderContent = (content: string, isContactSection: boolean) => {
  if (isContactSection) {
    return renderContactLinks(content);
  }
  return <Text>{content}</Text>;
};

export const PolicyComponent: React.FC<PolicyComponentProps> = ({
  title,
  lastUpdated,
  content,
  onAccept,
  onDecline,
}) => {
  const router = useRouter();

  return (
    <PolicyContainer>
      <Header>
        <BackButton onClick={() => router.back()}>
          <BsArrowLeft />
        </BackButton>
      </Header>

      <Title>{title}</Title>
      <LastUpdated>Last Updated: {lastUpdated}</LastUpdated>

      <Content>
        {content.map((section, index) => (
          <Section key={index}>
            {section.title && <SectionTitle>{section.title}</SectionTitle>}
            {renderContent(
              section.content,
              section.title?.toLowerCase().includes("contact")
            )}
            {section.subsections?.map((subsection, subIndex) => (
              <div key={subIndex}>
                <SectionTitle>{subsection.title}</SectionTitle>
                {renderContent(
                  subsection.content,
                  subsection.title?.toLowerCase().includes("contact")
                )}
              </div>
            ))}
          </Section>
        ))}
      </Content>
    </PolicyContainer>
  );
};

export default PolicyComponent;
