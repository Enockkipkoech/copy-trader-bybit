import React, { useEffect } from "react";
import { NavbarWrapper, NotificationBadge } from "./navbar-styles";
import { IoChevronBackOutline, IoNotificationsOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi";
import { useRouter } from "next/router";
import { IconButtons } from "../common/common-styles";
import { GET_My_NOTIFICATION } from "@/queries/notification";
import { useQuery } from "@apollo/client";
import { Notification } from "@/types/notification";

const Navbar = () => {
  const router = useRouter();

  //fetch and count unread notifications
  const { data: notificationData } = useQuery(GET_My_NOTIFICATION, {
    variables: {
      orderBy: { createdAt: "desc" },
      where: { type: "InApp" },
    },
    fetchPolicy: "network-only",
    pollInterval: 60000,
    notifyOnNetworkStatusChange: true,
  });
  const [unReadCount, setUReadCount] = React.useState(0);

  useEffect(() => {
    if (notificationData) {
      const unReadNotifications = notificationData?.myNotifications.filter(
        (notification: Notification) => notification.status !== "Read"
      );
      setUReadCount(unReadNotifications.length);
    }
  }, [notificationData]);

  return (
    <NavbarWrapper>
      <IconButtons className="back_button" onClick={() => router.back()}>
        <IoChevronBackOutline size={22} />
      </IconButtons>
      <div className="right_side">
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
      </div>
    </NavbarWrapper>
  );
};

export default Navbar;
