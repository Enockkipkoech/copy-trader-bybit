import React, { useState } from "react";
import { GoArrowLeft } from "react-icons/go";
import { FiEdit2 } from "react-icons/fi";
import { useRouter } from "next/router";
import {
  ProfieContainer,
  ProfileWrapper,
  IconButton2,
  ProfileHeader,
  HeaderGrid,
  ProfileImage,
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

type EditingState = {
  name: boolean;
  email: boolean;
  phone: boolean;
};

type FormData = {
  name: string;
  email: string;
  phone: string;
};

type FieldName = keyof FormData;

const Edit = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isEditing, setIsEditing] = useState<EditingState>({
    name: false,
    email: false,
    phone: false,
  });

  const [formData, setFormData] = useState<FormData>({
    name: "James Juma",
    email: "johndoe@example.com",
    phone: "+254 123 456",
  });

  const handleChange = (field: FieldName, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleEdit = (field: FieldName) => {
    setIsEditing((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSave = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Saving user data:", formData);

      setIsEditing({
        name: false,
        email: false,
        phone: false,
      });

      router.push("/profile-information");
    } catch (error) {
      console.error("Error saving profile:", error);
    } finally {
      setIsSubmitting(false);
    }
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
          <IconButton3 onClick={() => router.back()}>
            <GoArrowLeft size={22} />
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
          <GridHeader>Edit Personal Info</GridHeader>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Name</GridTitle2>
              {isEditing.name ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  style={{
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    fontSize: "14px",
                    width: "100%",
                  }}
                />
              ) : (
                <SubTitle2>{formData.name}</SubTitle2>
              )}
            </GridTabItem2>
            <div>
              <IconButton3 onClick={() => toggleEdit("name")}>
                <FiEdit2 size={13} fill="#8F94A3" />
              </IconButton3>
            </div>
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Email</GridTitle2>
              {isEditing.email ? (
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
                <SubTitle2>{formData.email}</SubTitle2>
              )}
            </GridTabItem2>
            <div>
              <IconButton3 onClick={() => toggleEdit("email")}>
                <FiEdit2 size={13} fill="#8F94A3" />
              </IconButton3>
            </div>
          </GridTab>

          <GridTab>
            <GridTabItem2>
              <GridTitle2>Phone Number</GridTitle2>
              {isEditing.phone ? (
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
                <SubTitle2>{formData.phone}</SubTitle2>
              )}
            </GridTabItem2>
            <div>
              <IconButton3 onClick={() => toggleEdit("phone")}>
                <FiEdit2 size={13} fill="#8F94A3" />
              </IconButton3>
            </div>
          </GridTab>

          <SaveButton
            onClick={handleSave}
            disabled={isSubmitting}
            style={{
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.7 : 1,
            }}
          >
            {isSubmitting ? "Submitting..." : "Save"}
          </SaveButton>
        </Grid2>
      </ProfileWrapper>
    </ProfieContainer>
  );
};

export default Edit;
