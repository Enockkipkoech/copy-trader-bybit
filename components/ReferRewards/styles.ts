// components/ReferRewards/styles.ts
import Image from 'next/image';
import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(80px);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 600px;
  width: 100%;
  min-height: 134px;
  height: 100%;
  overflow: hidden; // This ensures the glow stays within
  // isolation: isolate;

  &::before {
    content: '';
    position: absolute;
    width: 140px;
    height: 140px;
    background: #0034FF;
    filter: blur(45px);
    border-radius: 50%;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: -1;
    opacity: 0.3;
  }
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
  z-index: 2;
  margin-top:15px;
`;

export const SubTitle = styled.span`
  color: #7893A3;
  font-size: 13px;
  font-weight: 700;
  font-family: 'DM Sans', sans-serif;
  line-height: 13.02px;
  letter-spacing: 0.5px;
  text-align: left;
`;

export const Title = styled.h2`
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 500;
  font-family: 'DM Sans', sans-serif;
  line-height: 20.6px;
  margin: 0;
  
`;

export const Indicators = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 16px;
  justify-content: center;
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
`;

interface DotProps {
  active?: boolean;
}

export const Dot = styled.div<DotProps>`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: ${props => props.active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.2)'};
`;

export const ImageWrapper = styled.div`
  width: 130px;
  height: 87px;
  position: relative;
  border-radius: 100px;
  overflow: hidden;
  background: #1B262C;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  margin-top:15px;

`;

export const StyledImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;