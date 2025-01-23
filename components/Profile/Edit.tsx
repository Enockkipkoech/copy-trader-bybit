import React, { useState, useEffect, useRef } from "react";
import { FiEdit2, FiLock } from "react-icons/fi";
import { useRouter } from "next/router";
import { useMutation } from "@apollo/client";
import { GET_CURRENT_USER_QUERY, UPDATE_USER_QUERY } from "@/queries/auth";
import Image from "next/image";
import toast from "react-hot-toast";
import styled from "styled-components";
import {
  // ProfieContainer,
  ProfileWrapper,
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
  SaveButton,
  IconButton3,
} from "./styles";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import { Fade } from "react-awesome-reveal";

const AVATARS = [
  "/Avatar.svg",
  "/Avatar2.svg",
  "/Avatar3.svg",
  "/Avatar4.svg",

  "/Avatar6.svg",
];

const AvatarPopover = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  z-index: 1000;
  width: max-content;
  min-width: 200px;
  border: 1px solid #eee;
`;

const AvatarOption = styled.div`
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 50%;
  padding: 4px;

  &:hover {
    transform: scale(1.1);
    background: #f5f5f5;
  }

  img {
    border-radius: 50%;
  }
`;

const AvatarWrapper = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: #007bff;
  }

  &:hover::after {
    content: "Change Avatar";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    font-size: 12px;
    padding: 8px 4px;
    text-align: center;
  }
`;

const DisabledField = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
  font-style: italic;
  font-size: 12px;
`;

type EditingState = {
  firstName: boolean;
  lastName: boolean;
  email: boolean;
  phone: boolean;
  username: boolean;
};

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  username: string;
  photo: string;
};

type EditableFieldName = keyof EditingState;

const DEFAULT_AVATAR = "/avatarC.svg";

const getValidImageUrl = (url: string | null | undefined): string => {
  if (!url) return DEFAULT_AVATAR;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return url;
  return `/${url}`;
};

const Edit = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const avatarPopoverRef = useRef<HTMLDivElement>(null);
  const avatarWrapperRef = useRef<HTMLDivElement>(null);
  const [hasInitialEmail, setHasInitialEmail] = useState(false);
  const [hasInitialPhone, setHasInitialPhone] = useState(false);

  const [updateProfile, { loading: updateLoading }] = useMutation(
    UPDATE_USER_QUERY,
    {
      onCompleted: () => {
        toast.success("Profile updated successfully!");
        router.push("/profile-information");
      },
      onError: (error) => {
        toast.error(error.message || "Failed to update profile");
        setIsSubmitting(false);
      },
    }
  );

  const [isEditing, setIsEditing] = useState<EditingState>({
    firstName: false,
    lastName: false,
    email: false,
    phone: false,
    username: false,
  });

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    username: "",
    photo: "",
  });

  //check and compare the initial form data with the user data
  const [initialFormData, setInitialFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    username: "",
    photo: "",
  });

  useEffect(() => {
    if (user) {
      const initialData = {
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        email: user?.email || "",
        phone: user?.phone || "",
        username: user?.username || "",
        photo: user?.photo || "",
      };
      setFormData(initialData);
      setInitialFormData(initialData);
      
      // Set initial field existence
      setHasInitialEmail(!!user?.email);
      setHasInitialPhone(!!user?.phone);
    }
  }, [user])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        avatarPopoverRef.current &&
        avatarWrapperRef.current &&
        !avatarPopoverRef.current.contains(event.target as Node) &&
        !avatarWrapperRef.current.contains(event.target as Node)
      ) {
        setShowAvatarSelector(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (
    field: keyof Omit<FormData, "photo">,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleEdit = (field: EditableFieldName) => {
    // Prevent editing email and phone if they already exist
    if ((field === 'email' && hasInitialEmail) || 
        (field === 'phone' && hasInitialPhone)) {
      toast.error(`Cannot edit existing ${field}`);
      return;
    }
    
    setIsEditing((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleAvatarSelect = (avatar: string) => {
    setFormData((prev) => ({
      ...prev,
      photo: avatar,
    }));
    setShowAvatarSelector(false);
    setImageError(false);
  };

  const handleSave = async () => {
    if (isSubmitting || updateLoading) return;

    // Check if anything has changed before submitting
    const isChanged = Object.keys(formData).some(
      (key) =>
        formData[key as keyof FormData] !==
        initialFormData[key as keyof FormData]
    );

    if (!isChanged) {
      toast.error("No changes detected, try updating some fields");
      return;
    }

    try {
      setIsSubmitting(true);

      await updateProfile({
        variables: {
          input: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            username: formData.username,
            photo: formData.photo,
          },
        },
        refetchQueries: [{ query: GET_CURRENT_USER_QUERY }],
      });
    } catch (error) {
      console.error("Error saving profile:", error);
      toast.error("Failed to update profile");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const profileImageSrc =
    imageError || !formData.photo
      ? DEFAULT_AVATAR
      : getValidImageUrl(formData.photo);

  return (
    <ProfileWrapper>
      <ProfileHeader>
        <HeaderGrid>
          <div style={{ position: "relative" }}>
            <AvatarWrapper
              ref={avatarWrapperRef}
              onClick={() => setShowAvatarSelector(!showAvatarSelector)}
            >
              <Image
                src={profileImageSrc}
                alt="Profile Image"
                layout="fill"
                objectFit="cover"
                onError={handleImageError}
                priority
              />
            </AvatarWrapper>
            {showAvatarSelector && (
              <AvatarPopover ref={avatarPopoverRef}>
                {AVATARS.map((avatar, index) => (
                  <AvatarOption
                    key={index}
                    onClick={() => handleAvatarSelect(avatar)}
                  >
                    <Image
                      src={avatar}
                      alt={`Avatar ${index + 1}`}
                      width={50}
                      height={50}
                      objectFit="cover"
                    />
                  </AvatarOption>
                ))}
              </AvatarPopover>
            )}
          </div>
          <ProfileName>{`${formData.firstName} ${formData.lastName}`}</ProfileName>
          <ProfileName2>{formData.username}</ProfileName2>
        </HeaderGrid>
      </ProfileHeader>

      <Grid2>
        <GridHeader>Edit Personal Info</GridHeader>
        <Fade style={{ width: "100%" }} triggerOnce cascade duration={500}>
          <GridTab>
            <GridTabItem2>
              <GridTitle2>First Name</GridTitle2>
              {isEditing.firstName ? (
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  style={{
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    fontSize: "14px",
                    width: "100%",
                  }}
                />
              ) : (
                <SubTitle2>{formData.firstName}</SubTitle2>
              )}
            </GridTabItem2>
            <div>
              <IconButton3 onClick={() => toggleEdit("firstName")}>
                <FiEdit2 size={13} fill="#8F94A3" />
              </IconButton3>
            </div>
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Last Name</GridTitle2>
              {isEditing.lastName ? (
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  style={{
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    fontSize: "14px",
                    width: "100%",
                  }}
                />
              ) : (
                <SubTitle2>{formData.lastName}</SubTitle2>
              )}
            </GridTabItem2>
            <div>
              <IconButton3 onClick={() => toggleEdit("lastName")}>
                <FiEdit2 size={13} fill="#8F94A3" />
              </IconButton3>
            </div>
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Email</GridTitle2>
              {hasInitialEmail ? (
                <DisabledField>
                  <FiLock size={12} />
                  <span>Cannot edit existing email</span>
                  <SubTitle2>{formData.email}</SubTitle2>
                </DisabledField>
              ) : isEditing.email ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  style={{
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    fontSize: "14px",
                    width: "100%",
                  }}
                />
              ) : (
                <SubTitle2>{formData.email || "No email added"}</SubTitle2>
              )}
            </GridTabItem2>
            {!hasInitialEmail && (
              <div>
                <IconButton3 onClick={() => toggleEdit("email")}>
                  <FiEdit2 size={13} fill="#8F94A3" />
                </IconButton3>
              </div>
            )}
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Phone Number</GridTitle2>
              {hasInitialPhone ? (
                <DisabledField>
                  <FiLock size={12} />
                  <span>Cannot edit existing phone number</span>
                  <SubTitle2>{formData.phone}</SubTitle2>
                </DisabledField>
              ) : isEditing.phone ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  style={{
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    fontSize: "14px",
                    width: "100%",
                  }}
                />
              ) : (
                <SubTitle2>{formData.phone || "No phone number added"}</SubTitle2>
              )}
            </GridTabItem2>
            {!hasInitialPhone && (
              <div>
                <IconButton3 onClick={() => toggleEdit("phone")}>
                  <FiEdit2 size={13} fill="#8F94A3" />
                </IconButton3>
              </div>
            )}
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Username</GridTitle2>
              {isEditing.username ? (
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleChange("username", e.target.value)}
                  style={{
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    fontSize: "14px",
                    width: "100%",
                  }}
                />
              ) : (
                <SubTitle2>{formData.username}</SubTitle2>
              )}
            </GridTabItem2>
            <div>
              <IconButton3 onClick={() => toggleEdit("username")}>
                <FiEdit2 size={13} fill="#8F94A3" />
              </IconButton3>
            </div>
          </GridTab>

          <SaveButton
            onClick={handleSave}
            disabled={isSubmitting || updateLoading}
            style={{
              cursor: isSubmitting || updateLoading ? "not-allowed" : "pointer",
              opacity: isSubmitting || updateLoading ? 0.7 : 1,
              width: "100%",
            }}
          >
            {isSubmitting || updateLoading ? "Saving..." : "Save"}
          </SaveButton>
        </Fade>
      </Grid2>
    </ProfileWrapper>
  );
};

export default Edit;
