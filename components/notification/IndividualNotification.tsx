import React, { useEffect } from "react";
import {
  NotificationCardTitleWrapper,
  SingleNotificationContainer,
} from "./NotificationStyle";

const IndividualNotification = ({
  title,
  body,
  time,
  id,
}: {
  title: string;
  body: string;
  time: string;
  id: string;
}) => {
  useEffect(() => {
    console.log("Notification ID: ", id);
  }, [id]);

  return (
    <SingleNotificationContainer>
      <NotificationCardTitleWrapper>
        <h4>{title}</h4>
        <p>{time}</p>
      </NotificationCardTitleWrapper>
      <p>{body}</p>
    </SingleNotificationContainer>
  );
};

export default IndividualNotification;
