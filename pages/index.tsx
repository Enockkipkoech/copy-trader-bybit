// pages/index.tsx
import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  text-align: center;
  padding: 2rem;
`;

const Title = styled.h1`
  color: ${props => props.theme.colors.primary};
`;

export default function Home() {
  return (
    <Container>
      <Title>Welcome to My Themed Next.js App</Title>
      <p>This app supports dark and light themes!</p>
    </Container>
  );
}