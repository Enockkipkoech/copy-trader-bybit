import React from 'react';
import { useRouter } from 'next/router';
import { Container, Title, InputWrapper, Input, RightIcon } from './styles';
import { MdChevronRight } from 'react-icons/md';

const WithdrawUSDT: React.FC = () => {
  const router = useRouter();
  const handleNext = () => {
    router.push(`/withdraw/${router.query.symbol}/network`); 
  };
  return (
    <Container>
      <Title>Withdraw USDT</Title>
      <InputWrapper>
        <Input placeholder="External wallet address" />
        <RightIcon onClick={handleNext}>
          <MdChevronRight size={24} color="#6F767E" />
        </RightIcon>
      </InputWrapper>
    </Container>
  );
};

export default WithdrawUSDT;