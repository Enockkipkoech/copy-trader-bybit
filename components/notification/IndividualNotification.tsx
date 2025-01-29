import React, { useEffect } from "react";
import {
  NotificationCardTitleWrapper,
  SingleNotificationContainer,
} from "./NotificationStyle";
import { useMutation } from "@apollo/client";
import { UPDATE_MY_NOTIFICATIONS_READ_STATUS } from "@/queries/notification";
import { TradeMessageFormatter } from "./Notification";

const IndividualNotification = ({
  title,
  body,
  time,
  id,
  isRead,
}: {
  title: string;
  body: string;
  time: string;
  id: string;
  isRead: boolean;
}) => {
  const [updateNotificationStatus] = useMutation(
    UPDATE_MY_NOTIFICATIONS_READ_STATUS,
    {
      variables: {
        notificationId: id,
        status: "Read",
      },
    }
  );

  useEffect(() => {
    if (!isRead) {
      updateNotificationStatus();
    }
  }, [id, isRead, updateNotificationStatus]);

  return (
    <SingleNotificationContainer>
      <NotificationCardTitleWrapper $isRead={isRead}>
        <h4>{title}</h4>
        <p>{time}</p>
      </NotificationCardTitleWrapper>
      <p>{TradeMessageFormatter(body, 8)}</p>
    </SingleNotificationContainer>
  );
};

export default IndividualNotification;
