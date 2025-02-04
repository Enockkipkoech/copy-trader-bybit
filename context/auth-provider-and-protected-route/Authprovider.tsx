import { createContext, useContext, useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { User } from "@/types/auth";

interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  isAuthenticated: boolean;
  previousPath: React.RefObject<string | null>;
  isLoading: boolean;
}

// Define the AuthContext
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Create a custom hook for consuming the context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

// Implement the AuthProvider
/**
 * AuthProvider component that provides authentication context to its children.
 *
 * @param {AuthProviderProps} props - The properties for the AuthProvider component.
 * @param {React.ReactNode} props.children - The child components that will have access to the authentication context.
 *
 * @returns {JSX.Element} The AuthProvider component.
 *
 * @remarks
 * This component uses the `useQuery` hook to fetch the current user data and manages the authentication state.
 * It also tracks route changes to store the previous path and refetches the user data every 2 minutes.
 *
 * @example
 * ```tsx
 * <AuthProvider>
 *   <YourComponent />
 * </AuthProvider>
 * ```
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  const previousPath = useRef<string | null>(null);

  // Track route changes
  useEffect(() => {
    const handleRouteChange = () => {
      previousPath.current = router.asPath; // Update with the current path before changing
    };

    router.events.on("routeChangeStart", handleRouteChange);

    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
    };
  }, [router]);

  const { loading: isLoading, data } = useQuery(GET_CURRENT_USER_QUERY, {
    pollInterval: 2 * 60 * 1000, // Poll every 2 minutes
  });

  useEffect(() => {
    if (data) {
      setUser(data.currentUser);
      // console.log("data", data);
      setIsAuthenticated(true);
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
  }, [data, router]);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, previousPath, isLoading, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
