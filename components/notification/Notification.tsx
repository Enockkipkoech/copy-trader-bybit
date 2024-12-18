import React from "react";
import {
  CustomButton,
  NotificationContainer,
  NotificationHeaderWrapper,
  TabWrapper,
  TabBtnStyle,
  NotificationItemContainer,
  NotificationCard,
  NotificationCardTitleWrapper,
} from "./NotificationStyle";
import Image from "next/image";
import { useRouter } from "next/router";
import IndividualNotification from "./IndividualNotification";

const data = [
  {
    title: "Today",
    notification: [
      {
        title: "New Order",
        subtitle: "Your trade was placed successful.",
        desc: "Your trade was placed successfully. Please click this link to confirm the transaction on BNB scan.",
        time: "12:25 am",
        isRead: false,
      },
      {
        title: "Transfer",
        subtitle: "Transfer of 0.034BNB has been initiated",
        desc: "Transfer of 0.034BNB has been initiated. Please click this link to confirm the transaction on BNB scan.",
        time: "2:30 pm",
        isRead: true,
      },
    ],
  },
  {
    title: "Yesterday",
    notification: [
      {
        title: "New Order",
        subtitle: "Your trade was placed successful.",
        desc: "Your trade was placed successfully. Please click this link to confirm the transaction on BNB scan.",
        time: "12:25 am",
        isRead: false,
      },
      {
        title: "Transfer",
        subtitle: "Transfer of 0.034BNB has been initiated",
        time: "2:30 pm",
        desc: "Transfer of 0.034BNB has been initiated. Please click this link to confirm the transaction on BNB scan.",
        isRead: true,
      },
    ],
  },
  {
    title: "27 Nov 2024",
    notification: [
      {
        title: "Deposit",
        subtitle: "Deposit of 0.034BNB has been initiated",
        time: "12:25 am",
        desc: "Deposit of 0.034BNB has been initiated. Please click this link to confirm the transaction on BNB scan.",
        isRead: false,
      },
      {
        title: "Transfer",
        subtitle: "Transfer of 0.034BNB has been initiated",
        time: "2:30 pm",
        desc: "Transfer of 0.034BNB has been initiated. Please click this link to confirm the transaction on BNB scan.",
        isRead: true,
      },
    ],
  },
];

const Notification = () => {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [isExpandPage, setIsExpandPage] = React.useState(false);
  const [selectedNotification, setSelectedNotification] = React.useState({
    title: "",
    body: "",
    time: "",
  });

  //TODO: Implement the integration of the notification data

  return (
    <NotificationContainer>
      <NotificationHeaderWrapper>
        <h3>Notification</h3>
        <CustomButton
          onClick={() => {
            if (isExpandPage) {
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
          <NotificationHeaderWrapper>
            <p>All Notifications</p>
            <CustomButton onClick={() => router.back()}>
              Mark all as read
            </CustomButton>
          </NotificationHeaderWrapper>
          {data.map((item, index) => (
            <NotificationItemContainer key={index}>
              <h4>{item.title}</h4>
              {item.notification.map((notification, index) => (
                <NotificationCard
                  key={index}
                  onClick={() => {
                    setSelectedNotification({
                      title: notification.title,
                      body: notification.desc,
                      time: notification.time,
                    });
                    setIsExpandPage(true);
                  }}
                >
                  <NotificationCardTitleWrapper $isRead={notification.isRead}>
                    <h5>{notification.title}</h5>
                    <p>{notification.time}</p>
                  </NotificationCardTitleWrapper>
                  <p>{notification.subtitle}</p>
                </NotificationCard>
              ))}
            </NotificationItemContainer>
          ))}
        </>
      )}
      {isExpandPage && (
        <IndividualNotification
          title={selectedNotification.title}
          body={selectedNotification.body}
          time={selectedNotification.time}
        />
      )}
    </NotificationContainer>
  );
};

export default Notification;
