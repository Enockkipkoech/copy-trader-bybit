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

  const publicPaths = [
    "/",
    "/auth",
    "/learn-more",
    "/policy/terms",
    "/policy/cookie",
    "/policy/privacy"
  ];

  const isPublicPath = (path: string): boolean => {
    const isExactMatch = publicPaths.includes(path);
    const isPolicyPath = path.startsWith("/policy/");
    return isExactMatch || isPolicyPath;
  };

  const handleSessionExpired = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    toast.error("Session expired, please login again");
    router.push("/auth");
  };

  useEffect(() => {
    const currentPath = router.pathname;
    if (isPublicPath(currentPath)) return;

    const token = Cookies.get("token") || localStorage.getItem("token");
    const shouldRedirect = !user && !token;
    const isSessionExpired = token && !isLoading && !user;

    if (shouldRedirect) {
      router.push("/auth");
    } else if (isSessionExpired) {
      handleSessionExpired();
    }
  }, [router.pathname, isAuthenticated, user, isLoading]);

  if (isLoading && !isPublicPath(router.pathname)) {
    return <InitialLoader />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;