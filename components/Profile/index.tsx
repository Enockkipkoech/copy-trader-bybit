import React from "react";
import {
  Grid2,
  GridHeader,
  GridImage,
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
import { GoChevronRight } from "react-icons/go";
import { useRouter } from "next/router";
import { GoArrowLeft } from "react-icons/go";

const Profile = () => {
  const router = useRouter();

  return (
    <>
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
            <GridHeader>Information</GridHeader>
            <GridTab onClick={() => router.push("/profile-information")}>
              <GridTabItem>
                <GridImage src="/profile.png" alt="Profile Icon" />
                <GridTitle>Personal Info</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={18} />
            </GridTab>
            <GridTab onClick={() => router.push("/profile-settings")}>
              <GridTabItem>
                <GridImage src="/settings.png" alt="Settings Icon" />
                <GridTitle>Settings</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={18} />
            </GridTab>
            <GridTab>
              <GridTabItem>
                <GridImage src="/help.png" alt="Help Icon" />
                <GridTitle>Help Center</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={18} />
            </GridTab>
            <GridTab>
              <GridTabItem>
                <GridImage src="/security.png" alt="Security Icon" />
                <GridTitle>Security</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={18} />
            </GridTab>
            <GridTab>
              <GridTabItem>
                <GridImage src="/logout.png" alt="Logout Icon" />
                <GridTitle>Logout</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={18} />
            </GridTab>
          </Grid2>
        </ProfileWrapper>
      </ProfieContainer>
    </>
  );
};

export default Profile;
