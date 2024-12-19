import React from "react";
import {
  Grid2,
  GridHeader,
  GridTab,
  GridTabItem,
  GridTitle,
  HeaderGrid,
  IconButton2,
  ProfieContainer,
  ProfileHeader,
  ProfileImage,
  ProfileName,
  ProfileName2,
  ProfileWrapper,
} from "./styles";
import { GoArrowLeft } from "react-icons/go";
import { useRouter } from "next/router";
import CustomSwitch from "../common/CustomSwitch";

const Settings = () => {
  const router = useRouter();
  const [isSmsChecked, setIsSmsChecked] = React.useState(true);
  const [isEmailChecked, setIsEmailChecked] = React.useState(true);

  const handleToggleSms = () => {
    //TODO: Implement SMS toggle
    console.log("SMS Toggled");
    setIsSmsChecked(!isSmsChecked);
  };

  const handleToggleEmail = () => {
    //TODO: Implement Email toggle
    console.log("Email Toggled");
    setIsEmailChecked(!isEmailChecked);
  };

  return (
    <ProfieContainer>
      <ProfileWrapper>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            padding: "0 10px",
            position: "relative",
          }}
        >
          <IconButton2 onClick={() => router.back()}>
            <GoArrowLeft size={22} />
          </IconButton2>
        </div>
        <ProfileHeader>
          <HeaderGrid>
            <ProfileImage src="/avatar.png" alt="Profile Image" />
            <ProfileName>James Juma</ProfileName>
            <ProfileName2>@degen1</ProfileName2>
          </HeaderGrid>
        </ProfileHeader>
        <Grid2>
          <GridHeader>Settings</GridHeader>
          <GridTab>
            <GridTabItem>
              <GridTitle>Email Notification</GridTitle>
            </GridTabItem>
            <CustomSwitch
              onToggle={handleToggleEmail}
              isChecked={isEmailChecked}
            />
          </GridTab>
          <GridTab>
            <GridTabItem>
              <GridTitle>SMS Notification</GridTitle>
            </GridTabItem>
            <CustomSwitch onToggle={handleToggleSms} isChecked={isSmsChecked} />
          </GridTab>
        </Grid2>
      </ProfileWrapper>
    </ProfieContainer>
  );
};

export default Settings;
