import "../styles/globals.css";
import { NextPage } from "next";
import type { AppProps } from "next/app";
import { ReactElement, ReactNode, useEffect, useState } from "react";
import ThemeProvider from "../components/ThemeProvider";
import { Toaster } from "react-hot-toast";
import { ApolloWrapper } from "@/apollo/ApolloWrapper";

// Types for page and layout props
export type NextPageWithLayout<P = object, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);

  const [isMounted, setIsMounted] = useState(false); //

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <ApolloWrapper>
      <ThemeProvider>
        {getLayout(<Component {...pageProps} />)}
        <Toaster />
      </ThemeProvider>
    </ApolloWrapper>
  );
}
