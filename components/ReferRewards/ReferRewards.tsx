// components/ReferRewards/index.tsx
import React from 'react';
import * as S from './styles';

interface ReferRewardsProps {
  className?: string;
}

const ReferRewards: React.FC<ReferRewardsProps> = ({ className }) => {
  return (
    <S.Container className={className}>
      <S.ContentWrapper>
        <S.SubTitle>Refer Rewards</S.SubTitle>
        <S.Title>Earn 5$ rewards on every successfull referal</S.Title>
      </S.ContentWrapper>
      <S.ImageWrapper>
        <S.StyledImage
          src="/gift.png"
          alt="Gift Box Reward"
          width={100}
          height={87}
          priority
          quality={90}
        />
      </S.ImageWrapper>
      <S.Indicators>
        <S.Dot active />
        <S.Dot />
        <S.Dot />
      </S.Indicators>
    </S.Container>
  );
};

export default ReferRewards;