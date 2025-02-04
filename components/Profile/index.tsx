import React, { useState } from "react";
import {
  Grid2,
  GridHeader,
  GridImage,
  GridTab,
  GridTabItem,
  GridTitle,
  HeaderGrid,
  // IconButton2,
  ProfieContainer,
  ProfileHeader,
  ProfileName,
  ProfileName2,
  ProfileWrapper,
} from "./styles";
import { GoChevronRight } from "react-icons/go";
import { useRouter } from "next/router";
import LogoutModal from "../Modals/logoutModal";
import Cookies from "js-cookie";
// import { useQuery } from "@apollo/client";
// import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import Image from "next/image";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import { User } from "@/types/auth";

const Profile = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [imageError, setImageError] = useState(false);

  const getDisplayName = () => {
    if (user?.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    return user?.username || "Update Profile";
  };

  const getValidImageUrl = (url: string) => {
    if (!url) return "/avatar.png";
    return url.startsWith("http://") || url.startsWith("https://")
      ? url
      : url.startsWith("/")
      ? url
      : `/${url}`;
  };

  const ProfileImageComponent: React.FC<{ user: User | null }> = ({ user }) => {
    const profileImageUrl = getValidImageUrl(user?.photo || "");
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
    <>
      <ProfieContainer >
        <ProfileWrapper>
          <ProfileHeader>
            <HeaderGrid>
              <ProfileImageComponent user={user} />
              <ProfileName>{getDisplayName()}</ProfileName>
              <ProfileName2>{user?.username || "username"}</ProfileName2>
            </HeaderGrid>
          </ProfileHeader>
          <Grid2>
            <GridHeader>Information</GridHeader>
            <GridTab onClick={() => router.push("/profile-information")}>
              <GridTabItem>
                <GridImage src="/profile2.png" alt="Profile Icon" />
                <GridTitle>Personal Info</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={24} />
            </GridTab>
            {/* <GridTab onClick={() => router.push("/profile-settings")}>
              <GridTabItem>
                <GridImage src="/settings.png" alt="Settings Icon" />
                <GridTitle>Settings</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={18} />
            </GridTab> */}
            <GridTab onClick={() => setShowLogoutModal(true)}>
              <GridTabItem>
                <GridImage src="/logout.png" alt="Logout Icon" />
                <GridTitle>Logout</GridTitle>
              </GridTabItem>
              <GoChevronRight fill="#A4A8AB" size={24} />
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
