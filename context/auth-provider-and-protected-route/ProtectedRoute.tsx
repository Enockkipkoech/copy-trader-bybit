import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "./Authprovider";
import Cookies from "js-cookie";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  console.log(isAuthenticated, user);
  const router = useRouter();
  const excludedRoutes = ["/", "/auth"]; // Routes that don't need protection

  useEffect(() => {
    const token = Cookies.get("token") || localStorage.getItem("token");
    if (!token && !excludedRoutes.includes(router.pathname)) {
      router.push("/auth");
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.pathname]); // Depend only on the pathname to prevent continuous redirects

  if (!isAuthenticated && !excludedRoutes.includes(router.pathname)) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
