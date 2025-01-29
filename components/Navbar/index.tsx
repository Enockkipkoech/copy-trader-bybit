import React, { useEffect, useState } from "react";
import { NavbarWrapper, NotificationBadge } from "./navbar-styles";
import { IoChevronBackOutline, IoNotificationsOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi";
import { useRouter } from "next/router";
import { IconButtons } from "../common/common-styles";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import { GET_My_NOTIFICATION } from "@/queries/notification";
import { useQuery } from "@apollo/client";
import { Notification } from "@/types/notification";
import { FiEdit2 } from "react-icons/fi";

const Navbar = () => {
  const { previousPath } = useAuth();
  const router = useRouter();
  console.log("router.asPath", router);
  const [unReadCount, setUReadCount] = useState(0);

  // Fetch and count unread notifications
  const { data: notificationData } = useQuery(GET_My_NOTIFICATION, {
    variables: {
      orderBy: { createdAt: "desc" },
      where: { type: "InApp" },
    },
    fetchPolicy: "network-only",
    pollInterval: 60000,
    notifyOnNetworkStatusChange: true,
  });

  useEffect(() => {
    if (notificationData) {
      const unreadNotifications = notificationData?.myNotifications.filter(
        (notification: Notification) => notification.status !== "Read"
      );
      setUReadCount(unreadNotifications.length);
    }
  }, [notificationData]);

  // Handle back navigation, avoid going back to the auth page
  const handleBack = () => {
    if (previousPath.current === "/auth") {
      router.push("/");
    } else if (router.pathname === "/my-trades/[tradesId]") {
      router.push("/my-trades?tab=1");
    } else {
      router.back();
    }
  };

  // Conditional rendering based on current path
  const renderNotificationAndProfile = () => {
    if (
      router.asPath === "/profile" ||
      router.asPath === "/profile-edit" ||
      router.asPath === "/profile-settings"
    ) {
      return null;
    }

    return (
      <>
        <IconButtons
          onClick={() => router.push("/notifications")}
          style={{ position: "relative" }}
        >
          <IoNotificationsOutline size={22} />
          {unReadCount > 0 && (
            <NotificationBadge>
              {unReadCount > 99 ? "99+" : unReadCount}
            </NotificationBadge>
          )}
        </IconButtons>
        <IconButtons onClick={() => router.push("/profile")}>
          <HiOutlineUser size={22} />
        </IconButtons>
      </>
    );
  };

  return (
    <NavbarWrapper>
      <IconButtons className="back_button" onClick={handleBack} role="button">
        <IoChevronBackOutline size={22} />
      </IconButtons>
      <div className="right_side">
        {router.asPath === "/profile-information" ? (
          <IconButtons onClick={() => router.push("/profile-edit")}>
            <FiEdit2 size={20} />
          </IconButtons>
        ) : (
          renderNotificationAndProfile()
        )}
      </div>
    </NavbarWrapper>
  );
};

export default Navbar;
