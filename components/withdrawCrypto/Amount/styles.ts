import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`;

export const Title = styled.h1`
<<<<<<< HEAD
  color: #FFFFFF;
font-size: 20px;
font-weight: 700;
line-height: 26px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
display: flex;
justify-content: center;
margin-top: 52px;
=======
  color: #ffffff;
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
>>>>>>> 784bfedf3cacadbdfc1431422f85dbe4b9bfa21c
  margin-bottom: 32px;
`;

export const InputGroup = styled.div`
  margin-bottom: 24px;
  width: 100%;
`;

export const Label = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;

  span:first-child {
<<<<<<< HEAD
  
font-size: 12px;
font-weight: 400;
line-height: 15.62px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
color: #BAC2CC;

=======
    font-family: DM Sans;
    font-size: 12px;
    font-weight: 400;
    line-height: 15.62px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
    color: #bac2cc;
>>>>>>> 784bfedf3cacadbdfc1431422f85dbe4b9bfa21c
  }

  span:last-child {
<<<<<<< HEAD
  
font-size: 12px;
font-weight: 400;
line-height: 15.62px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
color: #BAC2CC;
=======
    font-family: DM Sans;
    font-size: 12px;
    font-weight: 400;
    line-height: 15.62px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
    color: #bac2cc;
>>>>>>> 784bfedf3cacadbdfc1431422f85dbe4b9bfa21c
  }
`;

export const InputWrapper = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
`;

export const Input = styled.input`
  background: transparent;
  border: none;
  color: white;
  font-size: 16px;
  width: 100%;
  outline: none;

  &::placeholder {
<<<<<<< HEAD
  
font-size: 12px;
font-weight: 400;
line-height: 24px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
color: #BAC2CC;

=======
    font-family: DM Sans;
    font-size: 12px;
    font-weight: 400;
    line-height: 24px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
    color: #bac2cc;
>>>>>>> 784bfedf3cacadbdfc1431422f85dbe4b9bfa21c
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[type="number"] {
    -moz-appearance: textfield;
  }
`;

export const Currency = styled.span`
  font-family: DM Sans;
  font-size: 14px;
  font-weight: 400;
  line-height: 18.2px;
  text-align: center;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: #ffffff80;
  border-radius: 5px;
  padding: 0px 5px;
  background: #2a3840;
`;

export const FeeItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
<<<<<<< HEAD
  
  span:first-child {

  font-size: 12px;
  font-weight: 400;
  line-height: 15.62px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: #BAC2CC;
=======
>>>>>>> 784bfedf3cacadbdfc1431422f85dbe4b9bfa21c

  span:first-child {
    font-family: DM Sans;
    font-size: 12px;
    font-weight: 400;
    line-height: 15.62px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
    color: #bac2cc;
  }

  span:last-child {
<<<<<<< HEAD
  
  font-size: 12px;
  font-weight: 400;
  line-height: 15.62px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: #BAC2CC;

=======
    font-family: DM Sans;
    font-size: 12px;
    font-weight: 400;
    line-height: 15.62px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
    color: #bac2cc;
>>>>>>> 784bfedf3cacadbdfc1431422f85dbe4b9bfa21c
  }
`;

export const BottomContainer = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  // background: #1c2127;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ContinueButton = styled.button`
  width: 100%;
  max-width: 343px;
  padding: 16px;
  background: #d6fc3e;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.408px;
  text-align: center;
  cursor: pointer;
  transition: opacity 0.2s;
  margin-bottom: 70px;

  &:hover {
    opacity: 0.9;
  }
`;

export const ErrorMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: rgba(255, 59, 48, 0.1);
  border-radius: 8px;
  margin: 16px 0;

  svg {
    color: #f83f5b;
  }

  span {
    color: #f83f5b;
    font-size: 14px;
  }
`;
