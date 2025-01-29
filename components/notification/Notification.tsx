import React, { useCallback, useEffect } from "react";
import {
  CustomButton,
  NotificationContainer,
  NotificationHeaderWrapper,
  TabWrapper,
  TabBtnStyle,
  NotificationItemContainer,
  NotificationCard,
  NotificationCardTitleWrapper,
  NotificationNotFoundText,
} from "./NotificationStyle";
import Image from "next/image";
import { useRouter } from "next/router";
import IndividualNotification from "./IndividualNotification";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_My_NOTIFICATION,
  UPDATE_MY_NOTIFICATIONS_STATUS,
} from "@/queries/notification";
import { groupNotificationsByDay } from "@/utils/notificationFormatter";
import {
  ExtendedNotification,
  GroupedNotification,
} from "@/types/notification";

const Notification = () => {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [isExpandPage, setIsExpandPage] = React.useState(false);
  const [selectedNotification, setSelectedNotification] = React.useState({
    id: "",
    title: "",
    body: "",
    time: "",
    status: "",
  });

  const {
    // loading: loadingNotification,
    data: notificationData,
    error: notificationError,
    refetch: refetchNotification,
  } = useQuery(GET_My_NOTIFICATION, {
    variables: {
      orderBy: { createdAt: "desc" },
      where: { type: "InApp" },
    },
    fetchPolicy: "network-only",
    pollInterval: 60000,
    notifyOnNetworkStatusChange: true,
  });

  const [formattedNotifications, setFormattedNotifications] = React.useState<
    GroupedNotification[]
  >([]);

  useEffect(() => {
    if (notificationData) {
      setFormattedNotifications(
        groupNotificationsByDay(
          notificationData.myNotifications,
          selectedTab == 1 ? "Read" : selectedTab == 2 ? "Unread" : "All"
        )
      );
    }
  }, [notificationData, selectedTab]);

  //update notification status and mark all as read
  const [updateNotificationStatus] = useMutation(
    UPDATE_MY_NOTIFICATIONS_STATUS,
    {
      onCompleted: () => {
        refetchNotification();
      },
    }
  );

  const handleNotificationUpdate = useCallback(() => {
    updateNotificationStatus({
      variables: {
        status: "Read",
      },
    });
  }, [updateNotificationStatus]);

  return (
    <NotificationContainer>
      <NotificationHeaderWrapper>
        <h3>Notification</h3>
        <CustomButton
          onClick={() => {
            if (isExpandPage) {
              refetchNotification();
              setIsExpandPage(false);
            } else {
              router.back();
            }
          }}
        >
          <Image src="/x_mark.svg" alt="close" width={35} height={35} />
        </CustomButton>
      </NotificationHeaderWrapper>
      {!isExpandPage && (
        <>
          <TabWrapper>
            <TabBtnStyle
              onClick={() => setSelectedTab(0)}
              $isChecked={selectedTab == 0}
            >
              All
            </TabBtnStyle>
            <TabBtnStyle
              onClick={() => setSelectedTab(1)}
              $isChecked={selectedTab == 1}
            >
              Read
            </TabBtnStyle>
            <TabBtnStyle
              onClick={() => setSelectedTab(2)}
              $isChecked={selectedTab == 2}
            >
              Unread
            </TabBtnStyle>
          </TabWrapper>

          {selectedTab == 0 && (
            <NotificationHeaderWrapper>
              <p>All Notifications</p>
              <CustomButton onClick={handleNotificationUpdate}>
                Mark all as read
              </CustomButton>
            </NotificationHeaderWrapper>
          )}

          {formattedNotifications.map(
            (item: GroupedNotification, index: number) => (
              <NotificationItemContainer key={index}>
                <h4>{item.dayName}</h4>
                {item.notifications.map(
                  (notification: ExtendedNotification, index: number) => (
                    <NotificationCard
                      key={index}
                      onClick={() => {
                        setSelectedNotification({
                          id: notification.id,
                          title: notification.category,
                          body: notification.body.message,
                          time: notification.formattedTime,
                          status: notification.status,
                        });
                        setIsExpandPage(true);
                      }}
                    >
                      <NotificationCardTitleWrapper
                        $isRead={notification.status === "Read"}
                      >
                        <h5>{notification.category}</h5>
                        <p>{notification.formattedTime}</p>
                      </NotificationCardTitleWrapper>
                      <p>{TradeMessageFormatter(notification.body.message)}</p>
                    </NotificationCard>
                  )
                )}
              </NotificationItemContainer>
            )
          )}
        </>
      )}

      {(notificationError ||
        !formattedNotifications ||
        formattedNotifications.length == 0) && (
        <NotificationNotFoundText>
          No Notification Available
        </NotificationNotFoundText>
      )}

      {isExpandPage && (
        <IndividualNotification
          id={selectedNotification.id}
          title={selectedNotification.title}
          body={selectedNotification.body}
          time={selectedNotification.time}
          isRead={selectedNotification.status == "Read"}
        />
      )}
    </NotificationContainer>
  );
};

export default Notification;

export const TradeMessageFormatter = (
  message: string,
  decimalPoint: number = 6
) => {
  const formatNumber = (num: string) => {
    const value = parseFloat(num);
    return value.toFixed(decimalPoint);
  };

  const processMessage = (text: string) => {
    let processedMessage = text;

    const patterns = [
      {
        regex: /Your profit\/loss is ([-]?\d+\.?\d*)/,
        formatValue: (value: number) => {
          const formattedValue = formatNumber(value.toString());
          return value >= 0 ? `+${formattedValue}` : formattedValue;
        },
        threshold: 0,
      },
      {
        regex: /Your net return is ([-]?\d+\.?\d*)/,
        formatValue: (value: number) => {
          const difference = value - 1;
          return (difference >= 0 ? "+" : "") + difference.toFixed(4);
        },
        threshold: 1,
      },
    ];

    // Process each pattern
    patterns.forEach(({ regex, formatValue, threshold }) => {
      const match = text.match(regex);
      if (match) {
        const value = parseFloat(match[1]);
        const displayValue = formatValue(value);
        const styledSpan = `<span class="value" style="color: ${
          value >= threshold ? "#22C55E" : "#EF4444"
        };">${displayValue}</span>`;
        processedMessage = processedMessage.replace(match[1], styledSpan);
      }
    });

    return processedMessage;
  };

  const processedText = processMessage(message);

  return <div dangerouslySetInnerHTML={{ __html: processedText }} />;
};
