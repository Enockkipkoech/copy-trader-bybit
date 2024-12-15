// components/Layout/index.tsx
import React from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import styled from 'styled-components';
import { useTheme } from './ThemeProvider';
import { useRouter } from 'next/router';

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: ${props => props.theme.colors.primary};
  color: white;
`;

const ThemeToggle = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1.5rem;
`;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toggleTheme, isDarkMode } = useTheme();
  const router = useRouter();
  const isLandingPage = router.pathname === '/';

  return (
    <>
      {!isLandingPage && (
        <Header>
          <h1>My Themed App</h1>
          <ThemeToggle onClick={toggleTheme}>
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </ThemeToggle>
        </Header>
      )}
      <main>{children}</main>
    </>
  );
};

export default Layout;