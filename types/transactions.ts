export interface ITransaction {
  from: string; // The sender's address
  to: string; // The recipient's address
  createdAt: string; // Date of transaction creation in ISO format
  fee: string | null; // Transaction fee, can be null
  gas: string; // Gas limit for the transaction
  gasPrice: string; // Gas price in wei
  gasUsed: string | null; // Amount of gas used, can be null
  hash: string; // Transaction hash (unique identifier)
  id: string; // Unique transaction ID
  methodId: string; // Method ID for the transaction
  status: string; // Status of the transaction
  timeStamp: string; // Timestamp of the transaction
  tokenAddress: string | null; // Address of the token involved, can be null
  tokenSymbol: string | null; // Symbol of the token involved, can be null
  transactionIndex: string | null; // Transaction index, can be null
  txreceipt_status: string; // Receipt status of the transaction
  type: string; // Type of transaction (withdrawal or deposit)
  updatedAt: string; // Date when the transaction was last updated
  value: string; // Transaction value
  userId: string; // User ID associated with the transaction
}
