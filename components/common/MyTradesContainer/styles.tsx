import styled from "styled-components";

export const MyTradeContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  width: 100%;
  height: 114px;
  background: #29363d;
  border-radius: 16px;
  padding: 20px;
  .token {
    font-size: 14px;
    font-weight: 400;
    line-height: 20.8px;
    color: rgba(255, 255, 255, 1);
  }
  .leverage {
    font-size: 14px;
    font-weight: 600;
    line-height: 18.2px;
    color: #c1c5c8;
  }
  .amount-change {
    font-size: 14px;
    font-weight: 400;
    line-height: 20.8px;
    color: #f83f5b;
  }
  .percentage-change {
    font-size: 10px;
    font-weight: 400;
    line-height: 13px;
    color: #02c173;
  }
  .amount {
    font-size: 14px;
    font-weight: 600;
    line-height: 20.8px;
    color: #ffffff;
  }
`;

export const TokenIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 50%;
  }
`;
