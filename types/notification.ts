export type Notification = {
  id: string;
  body: {
    message: string;
    additionalData: Record<string, unknown>;
  };
  status: string;
  readAt: string;
  createdAt: string;
  category: string;
};

export type ExtendedNotification = {
  id: string;
  body: {
    message: string;
    additionalData: Record<string, unknown>;
  };
  status: string;
  readAt: string;
  createdAt: string;
  category: string;
  formattedTime: string;
};

export type GroupedNotification = {
  dayName: string;
  notifications: ExtendedNotification[];
};
