import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import { User } from "@/types/auth";
import AlertModal from "@/components/Modals/AlertModal";

// Context for Modal
const ProfileUpdateAlertContext = createContext({
  isModalOpen: false,
  closeModal: () => {},
});

// Provider Component
const ProfileUpdateAlertProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const checkSession = () => {
      const isModalShown = sessionStorage.getItem("modalShown");
      const shouldShowModal = user ? isUserDetailsIncomplete(user) : false;
      const isExcludedRoute = router.pathname.startsWith("/profile");

      if (
        shouldShowModal &&
        !isModalShown &&
        !isExcludedRoute &&
        isCookieExpired("profileUpdate")
      ) {
        setModalOpen(true); // Show modal
        sessionStorage.setItem("modalShown", "true"); // Mark modal as shown
      }
    };

    checkSession();

    const intervalId = setInterval(() => {
      if (isCookieExpired("profileUpdate")) {
        sessionStorage.removeItem("modalShown"); // Reset modal state
        checkSession();
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(intervalId);
  }, [user, router.pathname]);

  const closeModal = () => {
    const expirationTime = 1; // Cookie expiration time in days
    const expirationDate = new Date(
      Date.now() + expirationTime * 24 * 60 * 60 * 1000
    ).toISOString(); // Expiry in 1 day
    setCookie("profileUpdate", expirationDate, expirationTime); // Reset cookie
    setModalOpen(false); // Close modal
  };

  const handleConfirm = () => {
    setModalOpen(false);
    closeModal();
    router.push("/profile-edit"); // Redirect to profile edit
  };

  return (
    <ProfileUpdateAlertContext.Provider value={{ isModalOpen, closeModal }}>
      {isModalOpen && (
        <AlertModal
          imageSrc="/updateprofileicon.svg"
          header="Update profile"
          message="To enjoy a seamless experience, please update your profile with all the necessary details."
          onConfirm={handleConfirm}
          onClose={closeModal}
          buttontext="Visit profile"
        />
      )}
      {children}
    </ProfileUpdateAlertContext.Provider>
  );
};

// Hook for using ProfileUpdateAlertContext
export const useProfileUpdateAlert = () =>
  useContext(ProfileUpdateAlertContext);

export default ProfileUpdateAlertProvider;

// Helper Functions
const isCookieExpired = (cookieName: string): boolean => {
  const cookieValue = Cookies.get(cookieName);
  if (!cookieValue) return true;

  const expirationDate = new Date(cookieValue);
  return expirationDate < new Date();
};

const setCookie = (name: string, value: string, days: number) => {
  Cookies.set(name, value, { expires: days });
};

const isUserDetailsIncomplete = (user: User) => {
  return (
    !user?.email ||
    !user?.phone ||
    !user?.firstName ||
    !user?.lastName ||
    !user?.username
  );
};
