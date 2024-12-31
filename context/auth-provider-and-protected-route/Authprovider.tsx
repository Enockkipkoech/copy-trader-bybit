import { createContext, useContext, useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { User } from "@/types/auth";
import InitialLoader from "@/components/SkeletonLoader/initialLoader";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  previousPath: React.RefObject<string | null>;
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

  const { loading, data, refetch } = useQuery(GET_CURRENT_USER_QUERY);

  useEffect(() => {
    if (data) {
      setUser(data.currentUser);
      console.log("data", data);
      setIsAuthenticated(true);
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
  }, [data, router]);

  useEffect(() => {
    //refetch every 5 minutes
    const interval = setInterval(() => {
      refetch();
    }, 300000);

    return () => clearInterval(interval);
  }, [refetch]);

  if (loading) {
    return <InitialLoader />;
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, previousPath }}>
      {children}
    </AuthContext.Provider>
  );
};
