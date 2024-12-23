import { gql } from "@apollo/client";

export const CREATE_SWAP_CRYPTO_TRANSACTION = gql`
  mutation CreateSwapCryptoTransaction($data: SwapCryptoTransactionCreateInput!) {
    createSwapCryptoTransaction(data: $data) {
      hash
      tokenAddress
      type
      id
      userId
      blockNumber
      timeStamp
      from
      to
      value
      gas
      gasPrice
      txreceipt_status
      methodId
      status
      confirmations
      fee
      transactionIndex
      gasUsed
      errorMessage
      tokenSymbol
      createdAt
      updatedAt
    }
  }
`;