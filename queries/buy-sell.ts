import { gql } from "@apollo/client";

export const BUY_SELL_QUERY = gql`
mutation BuySell($data: BuySellWhereInput!) {
  BuySell(data: $data) {
    amount
    fee
    invoiceNumber
    price
    
    quantity
    token
    totalQuantity
  }
}
`;