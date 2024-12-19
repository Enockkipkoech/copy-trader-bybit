import React, { useState } from "react";
import { useRouter } from "next/router";
import { GoArrowLeft } from "react-icons/go";
import { FiEdit2 } from "react-icons/fi";
import Image from "next/image";
import {
  ProfieContainer,
  ProfileWrapper,
  IconButton3,
  ProfileHeader,
  HeaderGrid,
  ProfileName,
  ProfileName2,
  Grid2,
  GridHeader,
  GridTab,
  GridTabItem2,
  GridTitle2,
  SubTitle2,
} from "./styles";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { useQuery } from "@apollo/client";

const Information = () => {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);
  const [userInfo, setUserInfo] = useState({
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    username: "",
  });

  const { loading, error, data } = useQuery(GET_CURRENT_USER_QUERY, {
    fetchPolicy: 'network-only',
    onCompleted: (data) => {
      if (data?.currentUser) {
        setUserInfo({
          email: data.currentUser.email || "",
          phone: data.currentUser.phone || "",
          firstName: data.currentUser.firstName || "",
          lastName: data.currentUser.lastName || "",
          username: data.currentUser.username || "",
        });
      }
    },
    onError: (error) => {
      console.error("Error fetching user data:", error);
    }
  });

  const getDisplayName = () => {
    if (userInfo.firstName && userInfo.lastName) {
      return `${userInfo.firstName} ${userInfo.lastName}`;
    }
    return userInfo.username || "Update Profile";
  };

  const getValidImageUrl = (url: string) => {
    if (!url) return "/avatar.png";
    
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    
    return url.startsWith("/") ? url : `/${url}`;
  };

  const ProfileImageComponent = () => {
    const profileImageUrl = getValidImageUrl(data?.currentUser?.photo);
    const fallbackImageUrl = "/avatar.png";

    return (
      <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden">
        <Image
          src={imageError ? fallbackImageUrl : profileImageUrl}
          alt="Profile"
          width={128}
          height={128}
          className="object-cover"
          onError={() => setImageError(true)}
          priority
        />
      </div>
    );
  };

  if (loading) {
    return (
      <ProfieContainer>
        <ProfileWrapper>
          <div>Loading profile information...</div>
        </ProfileWrapper>
      </ProfieContainer>
    );
  }

  if (error) {
    return (
      <ProfieContainer>
        <ProfileWrapper>
          <div>Error loading profile. Please try again.</div>
        </ProfileWrapper>
      </ProfieContainer>
    );
  }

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
          <IconButton3 onClick={() => router.back()}>
            <GoArrowLeft size={22} />
          </IconButton3>
          <IconButton3 onClick={() => router.push("/profile-edit")}>
            <FiEdit2 size={20} />
          </IconButton3>
        </div>
        
        <ProfileHeader>
          <HeaderGrid>
            <ProfileImageComponent />
            <ProfileName>{getDisplayName()}</ProfileName>
            <ProfileName2>
              {userInfo.username || "username"}
            </ProfileName2>
          </HeaderGrid>
        </ProfileHeader>
        
        <Grid2>
          <GridHeader>Personal Info</GridHeader>
          <GridTab>
            <GridTabItem2>
              <GridTitle2>Name</GridTitle2>
              <SubTitle2>
                {userInfo.firstName && userInfo.lastName
                  ? `${userInfo.firstName} ${userInfo.lastName}`
                  : "Not updated"}
              </SubTitle2>
            </GridTabItem2>
          </GridTab>
          
          <GridTab>
            <GridTabItem2>
              <GridTitle2>Email</GridTitle2>
              <SubTitle2>
                {userInfo.email || "Not updated"}
              </SubTitle2>
            </GridTabItem2>
          </GridTab>
          
          <GridTab>
            <GridTabItem2>
              <GridTitle2>Phone Number</GridTitle2>
              <SubTitle2>
                {userInfo.phone || "Not updated"}
              </SubTitle2>
            </GridTabItem2>
          </GridTab>
        </Grid2>
      </ProfileWrapper>
    </ProfieContainer>
  );
};

export default Information;