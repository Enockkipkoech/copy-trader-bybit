import React, { JSX } from "react";
import { ApolloProvider } from "@apollo/client";
import { useApollo } from "@/apollo/client";
import { getSession } from "@/utils/auth-lib";
import Cookies from "js-cookie";

/**
 * ApolloWrapper component that provides an Apollo Client to its children.
 *
 * This component retrieves a token from either the server-side cookies or
 * client-side local storage, and uses it to create an Apollo Client instance.
 *
 * @param {Object} props - The properties object.
 * @param {React.ReactNode} props.children - The child components to be wrapped by ApolloProvider.
 *
 * @returns {JSX.Element} The ApolloProvider component wrapping the children.
 */
export const ApolloWrapper = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element => {
  let token = getSession();

  if (typeof window === "undefined") {
    // Server-side
    token = Cookies.get("token") || "";
  } else {
    // Client-side
    token = localStorage.getItem("token") || "";
  }

  const client = useApollo(token || "");
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};
