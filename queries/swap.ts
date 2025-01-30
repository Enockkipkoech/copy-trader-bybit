import { gql } from "@apollo/client";

export const CREATE_SWAP_CRYPTO_TRANSACTION = gql`
  mutation CreateSwapCryptoTransaction(
    $data: SwapCryptoTransactionCreateInput!
  ) {
    createSwapCryptoTransaction(data: $data) {
      id
      userId
      hash
      tokenAddress
      tokenSymbol
      type
      blockNumber
      timeStamp
      from
      to
      value
      gas
      gasPrice
      gasUsed
      txreceipt_status
      methodId
      status
      confirmations
      fee
      transactionIndex
      errorMessage
      createdAt
      updatedAt
    }
  }
`;
