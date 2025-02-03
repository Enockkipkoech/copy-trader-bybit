import { JSX, useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "./Authprovider";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import InitialLoader from "@/components/SkeletonLoader/initialLoader";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute component ensures that only authenticated users can access certain routes.
 * It redirects unauthenticated users to the login page and handles session expiration.
 *
 * @component
 * @param {ProtectedRouteProps} props - The props for the ProtectedRoute component.
 * @param {React.ReactNode} props.children - The child components to render if the user is authenticated.
 *
 * @returns {JSX.Element} The rendered component.
 *
 * @example
 * <ProtectedRoute>
 *   <YourProtectedComponent />
 * </ProtectedRoute>
 *
 * @remarks
 * This component uses the `useAuth` hook to get the user's authentication status and the `useRouter` hook
 * to manage route navigation. It also checks for public paths that do not require authentication.
 *
 * @function
 * @name ProtectedRoute
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
}: ProtectedRouteProps): JSX.Element => {
  const { user, isLoading, isAuthenticated, setUser } = useAuth();
  const router = useRouter();

  const publicPaths = [
    "/",
    "/auth",
    "/learn-more",
    "/policy/terms",
    "/policy/cookie",
    "/policy/privacy",
  ];

  const isPublicPath = (path: string): boolean => {
    const isExactMatch = publicPaths.includes(path);
    const isPolicyPath = path.startsWith("/policy/");
    return isExactMatch || isPolicyPath;
  };

  const handleSessionExpired = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    setUser(null);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.pathname, isAuthenticated]); //Monitor only pathname and isAuthenticated to avoid infinite loop

  if (isLoading && !isPublicPath(router.pathname)) {
    return <InitialLoader />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
