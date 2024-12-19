import React, { useState } from "react";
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
  ProfileName,
  ProfileName2,
  ProfileWrapper,
} from "./styles";
import { GoChevronRight } from "react-icons/go";
import { useRouter } from "next/router";
import { GoArrowLeft } from "react-icons/go";
import LogoutModal from "../Modals/logoutModal";
import Cookies from "js-cookie";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import Image from "next/image";


interface CurrentUser {
  photo?: string;
  email: string;
  firstName: string;
  lastName: string;
  username: string;
}

interface CurrentUserData {
  currentUser: CurrentUser;
}

const Profile = () => {
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [userInfo, setUserInfo] = useState({
    email: "",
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
    return url.startsWith("http://") || url.startsWith("https://")
      ? url
      : url.startsWith("/")
      ? url
      : `/${url}`;
  };

  const ProfileImageComponent = ({ data }: { data?: CurrentUserData }) => {
    const profileImageUrl = getValidImageUrl(data?.currentUser?.photo || "");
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

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    setShowLogoutModal(false);
    router.push("/auth").then(() => {
      router.reload();
    });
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
              <ProfileImageComponent data={data} />
              <ProfileName>{getDisplayName()}</ProfileName>
              <ProfileName2>{userInfo.username || "username"}</ProfileName2>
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
            <GridTab onClick={() => setShowLogoutModal(true)}>
              <GridTabItem>
                <GridImage src="/logout.png" alt="Logout Icon" />
                <GridTitle>Logout</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={18} />
            </GridTab>
          </Grid2>
        </ProfileWrapper>
      </ProfieContainer>

      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onLogout={handleLogout}
      />
    </>
  );
};

export default Profile;