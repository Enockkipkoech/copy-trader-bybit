import { gql } from "@apollo/client";

export const GET_My_NOTIFICATION = gql`
  query GetMyNotification(
    $orderBy: NotificationWhereOrderByInput
    $where: NotificationWhereInput
  ) {
    myNotifications(orderBy: $orderBy, where: $where) {
      id
      body
      status
      readAt
      createdAt
      category
    }
  }
`;

export const UPDATE_MY_NOTIFICATIONS_STATUS = gql`
  mutation UpdateMyNotificationsStatus($status: NotificationStatus!) {
    updateMyNotificationsStatus(status: $status) {
      message
      success
    }
  }
`;

export const UPDATE_MY_NOTIFICATIONS_READ_STATUS = gql`
  mutation UpdateNotification(
    $notificationId: String!
    $status: NotificationStatus!
  ) {
    updateNotification(notificationId: $notificationId, status: $status) {
      body
    }
  }
`;
