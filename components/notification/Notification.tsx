import React from "react";
import {
  CustomButton,
  NotificationContainer,
  NotificationHeaderWrapper,
  TabWrapper,
  TabBtnStyle,
} from "./NotificationStyle";
import Image from "next/image";
import { useRouter } from "next/router";

const Notification = () => {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = React.useState(0);
  return (
    <NotificationContainer>
      <NotificationHeaderWrapper>
        <h3>Notification</h3>
        <CustomButton onClick={() => router.back()}>
          <Image src="/x_mark.svg" alt="close" width={35} height={35} />
        </CustomButton>
      </NotificationHeaderWrapper>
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
    </NotificationContainer>
  );
};

export default Notification;
