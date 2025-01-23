export type Iwallet = {
  __typename: "AllowedTokensResponse";
  address: string;
  symbol: string;
  decimals: number;
  balance: string;
  amountInUsd: string;
  info: {
    __typename: "Cryptocurrency";
    name: string;
    symbol: string;
    circulating_supply: number;
    total_supply: number;
    max_supply: number | null;
    cmc_rank: number;
    price: number;
    volume_24h: number;
    market_cap: number;
    percent_change_1h: number;
    percent_change_24h: number;
    percent_change_7d: number;
    percent_change_30d: number;
  };
};

export type FiatWallet = {
  __typename: "FiatWallet";
  id: string;
  user: {
    __typename: "User";
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    phoneVerified: boolean;
  };
  userId: string;
  fiat: {
    __typename: "Fiat";
    id: string;
    symbol: string;
    name: string;
  };
  fiatId: string;
  balance: number;
  lockedBal: number;
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
};
