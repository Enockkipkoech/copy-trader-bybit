import { gql } from "@apollo/client";

export const CONVERTER_QUERY = gql`
  mutation GetTokenPrice($data: GetTokenPriceInput!) {
    getTokenPrice(data: $data) {
      price
      symbol
    }
  }
`;
