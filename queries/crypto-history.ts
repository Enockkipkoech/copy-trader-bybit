import { gql } from "@apollo/client";

export const SWAP_TRANSACTION_HISTORY = gql`
  query CryptoTransactions($where: CryptoTransactionWhereInput) {
    cryptoTransactions(where: $where) {
      id
      userId
      hash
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
      type
      transferMethod
      confirmations
      fee
      transactionIndex
      gasUsed
      errorMessage
      user {
        id
        email
      }
      tokenAddress
      tokenSymbol
      createdAt
      updatedAt
    }
  }
`;