import "../styles/globals.css";
import "react-loading-skeleton/dist/skeleton.css";
import { NextPage } from "next";
import type { AppProps } from "next/app";
import { ReactElement, ReactNode, useEffect, useState } from "react";
import ThemeProvider from "../components/ThemeProvider";
import { Toaster } from "react-hot-toast";
import { ApolloWrapper } from "@/apollo/ApolloWrapper";
import { AuthProvider } from "@/context/auth-provider-and-protected-route/Authprovider";
import ProtectedRoute from "@/context/auth-provider-and-protected-route/ProtectedRoute";
import { FavoritesTradersProvider } from "@/context/AddTradeToFav";
import ProfileUpdateAlertProvider from "@/context/ProfileUpdateAlertProvider";
import MetadataProvider from "@/context/useMetadata";
import "react-alice-carousel/lib/alice-carousel.css";
import NetworkError from "@/components/NetworkError";

// Types for page and layout props
export type NextPageWithLayout<P = object, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);
  const [isOnline, setIsOnline] = useState(true);

  const [isMounted, setIsMounted] = useState(false); //

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Track network status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    // Add event listeners for online/offline events
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Cleanup event listeners
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isMounted) {
    return null;
  }

  /**
   * The component hierarchy is as follows:
   * - MetadataProvider
   * - ThemeProvider
   * - ApolloWrapper: Provides Apollo Client context for GraphQL queries.
   * - AuthProvider: Manages user authentication state and provides it to the rest of the app.
   * - ProtectedRoute: Protects routes that require authentication.
   *
   * The order is mandatory for the first 4 components:
   * 0. MetadataProvider
   * 1. ThemeProvider
   * 2. ApolloWrapper must wrap AuthProvider because GraphQL queries depend on the Apollo context.
   * 3. AuthProvider must wrap ProtectedRoute to ensure authentication state is available before attempting to access protected routes.
   * 4. ProtectedRoute must wrap the rest of the app to protect routes that require authentication.
   *
   */

  return (
    <MetadataProvider newMetadata={pageProps.metadata}>
      <ThemeProvider>
        {!isOnline ? (
          <NetworkError />
        ) : (
          <ApolloWrapper>
            <AuthProvider>
              <ProtectedRoute>
                <FavoritesTradersProvider>
                  <ProfileUpdateAlertProvider>
                    {getLayout(<Component {...pageProps} />)}
                    <Toaster />
                  </ProfileUpdateAlertProvider>
                </FavoritesTradersProvider>
              </ProtectedRoute>
            </AuthProvider>
          </ApolloWrapper>
        )}
      </ThemeProvider>
    </MetadataProvider>
  );
}
