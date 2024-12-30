import styled from 'styled-components';


export const Title = styled.div`
font-family: Inter;
font-size: 20px;
font-weight: 700;
line-height: 26px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
margin-top: 52px;
  margin-bottom: 32px;

`;
export const Item = styled.div`
  display: flex;
  align-items: center;
  padding: 20px 16px;
  cursor: pointer;
  position: relative;
 
  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
    border-radius: 10px;
  }

  svg {
    color: #6F767E;
    &:hover {
      color: #8F959D;
    }
  }
`;

export const CoinInfo = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
`;

export const CoinIcon = styled.div`
  width: 32px;
  height: 32px;
  margin-right: 12px;
  
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }
`;

export const Text = styled.span`
  color: #FFFFFF;
  font-family: DM Sans;
font-size: 18px;
font-weight: 400;
line-height: 23.44px;
text-align: left;
text-underline-position: from-font;
text-decoration-skip-ink: none;
flex: 1;
`;

export const Amount = styled.span`
  color: #FFFFFF;
  font-family: DM Sans;
font-size: 12px;
font-weight: 400;
line-height: 18.2px;
text-align: center;
text-underline-position: from-font;
text-decoration-skip-ink: none;
margin-right:5px;
`;

export const Wrapper = styled.div`
  background: rgba(34, 46, 52, 1);
  border-radius: 10px;
  width: 100%;
  max-width: 400px;
  overflow: hidden;
  margin: 0 auto;
`;