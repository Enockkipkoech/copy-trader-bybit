import { gql } from "@apollo/client";

export const MpesaDepositMutation = gql`
  mutation MpesaDeposit($data: MpesaDepositWhereInput!) {
    mpesaDeposit(data: $data) {
      message
      success
    }
  }
`;
