// components/ReferRewards/styles.ts
import Image from "next/image";
import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(80px);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  min-height: 134px;
  height: 100%;
  overflow: hidden; // This ensures the glow stays within

  &::before {
    content: "";
    position: absolute;
    width: 140px;
    height: 140px;
    background: #0034ff;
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
  margin-top: 15px;
`;

export const SubTitle = styled.span`
  color: #7893a3;
  font-size: 13px;
  font-weight: 700;
  line-height: 13.02px;
  letter-spacing: 0.5px;
  text-align: left;
`;

export const Title = styled.h2`
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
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

export const ImageWrapper = styled.div`
  width: 130px;
  height: 87px;
  position: relative;
  border-radius: 100px;
  overflow: hidden;
  background: #1b262c;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  margin-top: 15px;
`;

export const StyledImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
