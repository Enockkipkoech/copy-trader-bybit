import React from "react";
import { MyTradeContainer } from "./styles";

interface TradeProps {
  icon: string;
  tokenName: string;
  leverage: number;
  token: string;
  amount: number;
  income: number;
  percentage: number;
}
const index: React.FC<TradeProps> = ({
  // icon,
  // tokenName,
  // leverage,
  // token,
  // amount,
  // income,
  // percentage
}) => {
  return <MyTradeContainer>index</MyTradeContainer>;
};

export default index;
