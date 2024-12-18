import React from "react";
import {
  Grid2,
  GridHeader,
  GridTab,
  GridTabItem2,
  GridTitle2,
  HeaderGrid,
  IconButton3,
  ProfieContainer,
  ProfileHeader,
  ProfileImage,
  ProfileName,
  ProfileName2,
  ProfileWrapper,
  SubTitle2,
} from "./styles";
import { GoArrowLeft } from "react-icons/go";
import { FiEdit2 } from "react-icons/fi";
import { useRouter } from "next/router";

const Information = () => {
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
            <IconButton3 onClick={() => router.back()}>
              <GoArrowLeft size={22} />
            </IconButton3>
            <IconButton3 onClick={() => router.push("/profile-edit")}>
              <FiEdit2 size={20} />
            </IconButton3>
          </div>
          <ProfileHeader>
            <HeaderGrid>
              <ProfileImage src="/avatar.png" alt="Profile Image" />
              <ProfileName>James Juma</ProfileName>
              <ProfileName2>@degen1</ProfileName2>
            </HeaderGrid>
          </ProfileHeader>
          <Grid2>
            <GridHeader>Personal Info</GridHeader>
            <GridTab>
              <GridTabItem2>
                <GridTitle2>Name</GridTitle2>
                <SubTitle2>James Juma</SubTitle2>
              </GridTabItem2>
            </GridTab>
            <GridTab>
              <GridTabItem2>
                <GridTitle2>Email</GridTitle2>
                <SubTitle2>johndoe@example.com</SubTitle2>
              </GridTabItem2>
            </GridTab>
            <GridTab>
              <GridTabItem2>
                <GridTitle2>Phone Number</GridTitle2>
                <SubTitle2>+254 123 456 789</SubTitle2>
              </GridTabItem2>
            </GridTab>
          </Grid2>
        </ProfileWrapper>
      </ProfieContainer>
    </>
  );
};

export default Information;
