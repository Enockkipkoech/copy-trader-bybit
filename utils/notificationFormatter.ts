/* eslint-disable @typescript-eslint/no-explicit-any */
import { ExtendedNotification, Notification } from "@/types/notification";

export function groupNotificationsByDay(
  notifications: Notification[],
  status: string = "All"
) {
  const formatDate = (date: Date): string => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }
  };

  const formatTime = (date: Date): string => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    const minutesStr = minutes < 10 ? `0${minutes}` : minutes;
    return `${hours}:${minutesStr}${ampm}`;
  };

  // Filter notifications based on status
  const filteredNotifications = notifications.filter((notification: any) => {
    if (status === "All") return true;
    if (status === "Read") return notification.status === "Read";
    if (status === "Unread") return notification.status !== "Read";
    return false; // Fallback for invalid status
  });

  const grouped: Record<string, ExtendedNotification[]> = {};

  filteredNotifications.forEach((notification: any) => {
    const date = new Date(notification.createdAt);
    const dayName = formatDate(date);

    const formattedNotification = {
      ...notification,
      formattedTime: formatTime(date),
    };

    if (!grouped[dayName]) {
      grouped[dayName] = [];
    }
    grouped[dayName].push(formattedNotification);
  });

  return Object.keys(grouped).map((dayName) => ({
    dayName,
    notifications: grouped[dayName],
  }));
}
