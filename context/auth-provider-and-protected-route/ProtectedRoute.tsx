import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "./Authprovider";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import InitialLoader from "@/components/SkeletonLoader/initialLoader";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const excludedRoutes = ["/", "/auth", "/learn-more"]; // Routes that don't need protection

  useEffect(() => {
    const token = Cookies.get("token") || localStorage.getItem("token");
    if (!user && !token && !excludedRoutes.includes(router.pathname)) {
      router.push("/auth");
    } else if (
      token &&
      !isLoading &&
      !excludedRoutes.includes(router.pathname)
    ) {
      if (!user) {
        toast.error("Session expired, please login again");

        //remove token from cookies and local storage
        Cookies.remove("token");
        localStorage.removeItem("token");

        //timeout out and route to auth
        setTimeout(() => {
          router.push("/auth");
        }, 2000);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.pathname, isAuthenticated]); // Depend only on the pathname to prevent continuous redirects

  if (isLoading && !excludedRoutes.includes(router.pathname)) {
    return <InitialLoader />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
