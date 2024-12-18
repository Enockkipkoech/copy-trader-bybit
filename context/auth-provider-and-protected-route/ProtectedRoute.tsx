import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "./Authprovider";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated , user} = useAuth();
  console.log(isAuthenticated, user);
  const router = useRouter();
  const excludedRoutes = ["/", "/auth"]; // Routes that don't need protection

  useEffect(() => {
    if (!isAuthenticated && !excludedRoutes.includes(router.pathname)) {
      router.push("/auth");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, router]);

  if (!isAuthenticated && !excludedRoutes.includes(router.pathname)) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
