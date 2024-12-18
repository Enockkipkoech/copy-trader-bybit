import React from "react";
import { NotificationCardTitleWrapper, SingleNotificationContainer } from "./NotificationStyle";

const IndividualNotification = ({
  title,
  body,
  time,
}: {
  title: string;
  body: string;
  time: string;
}) => {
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
