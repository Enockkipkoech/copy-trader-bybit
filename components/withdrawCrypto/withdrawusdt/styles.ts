// styles.ts
import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
    height: 100vh;
`;

export const Title = styled.h1`
  color: #FFFFFF;
  font-family: Inter;
font-size: 20px;
font-weight: 700;
line-height: 26px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
display: flex;
justify-content: center;
margin-top: 52px;
  margin-bottom: 32px;

`;

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  background: #222E34;
  border-radius: 10px;
  margin-bottom: 16px;
  min-width: 345px;
  min-height:59px
`;

export const Input = styled.input`
  width: 100%;
  padding: 20px 48px 20px 16px;
  background: transparent;
  border: none;
  color: #FFFFFF;
  font-size: 16px;
  outline: none;
    font-family: DM Sans;


  &::placeholder {
    font-family: DM Sans;
font-size: 16px;
font-weight: 400;
line-height: 20.83px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;

  }
`;

export const RightIcon = styled.div`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  cursor: pointer;
`;