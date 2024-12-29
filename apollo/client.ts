import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";
import { useMemo } from "react";

// const httpLink = new HttpLink({ uri: "https://api.dollarapp.me/graphql" });
const httpLink = new HttpLink({ uri: "https://api.dollarsapp.ai/graphql" });

export const createApolloClient = (token: string) => {
  const authLink = new ApolloLink((operation, forward) => {
    operation.setContext({
      headers: {
        authorization: token ? `Bearer ${token}` : "",
      },
    });
    return forward(operation);
  });

  return new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
  });
};

export const useApollo = (token: string) => {
  const store = useMemo(() => createApolloClient(token), [token]);
  return store;
};
