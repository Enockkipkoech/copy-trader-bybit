import React, { useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import {
  // ProfieContainer,
  ProfileWrapper,
  // IconButton3,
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
  GridTabItem,
  GridImage,
  GridTitle,
} from "./styles";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import LogoutModal from "../Modals/logoutModal";
import Cookies from "js-cookie";
import { GoChevronRight } from "react-icons/go";


const Information = () => {
    const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  const { user } = useAuth();
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  if (!user) {
    router.push("/auth");
  }

  const getDisplayName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user?.firstName} ${user?.lastName}`;
    }
    return user?.username || "Update Profile";
  };

  const getValidImageUrl = (url: string) => {
    if (!url) return "/avatar.png";

    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }

    return url.startsWith("/") ? url : `/${url}`;
  };

  const ProfileImageComponent = () => {
    const profileImageUrl = getValidImageUrl(user?.photo || "/avatar.png");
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
      router.push("/auth");
    };

  return (
    // <ProfieContainer>
    <>
      <ProfileWrapper>
        <ProfileHeader>
          <HeaderGrid>
            <ProfileImageComponent />
            <ProfileName>{getDisplayName()}</ProfileName>
            <ProfileName2>{user?.username || "username"}</ProfileName2>
          </HeaderGrid>
        </ProfileHeader>

        <Grid2>
          <GridHeader>Personal Info</GridHeader>
          <GridTab>
            <GridTabItem2>
              <GridTitle2>Name</GridTitle2>
              <SubTitle2>
                {user?.firstName && user?.lastName
                  ? `${user?.firstName} ${user?.lastName}`
                  : "Not updated"}
              </SubTitle2>
            </GridTabItem2>
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Email</GridTitle2>
              <SubTitle2>{user?.email || "Not updated"}</SubTitle2>
            </GridTabItem2>
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Phone Number</GridTitle2>
              <SubTitle2>{user?.phone || "Not updated"}</SubTitle2>
            </GridTabItem2>
          </GridTab>
          <GridTab onClick={() => setShowLogoutModal(true)}>
            <GridTabItem>
              <GridImage src="/logout.png" alt="Logout Icon" />
              <GridTitle>Logout</GridTitle>
            </GridTabItem>
            <GoChevronRight fill="#A4A8AB" size={24} />
          </GridTab>
        </Grid2>
      </ProfileWrapper>
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onLogout={handleLogout}
      />
    </>
    // </ProfieContainer>
  );
};

export default Information;
