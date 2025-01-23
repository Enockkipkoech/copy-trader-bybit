import React, { useState } from "react";
import { ShareSocial } from "react-share-social";
import { YellowButton } from "../common/common-styles";
import styled from "styled-components";
// import toast from "react-hot-toast";

const MyTradesModalWrapper = styled("div")(({}) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  zIndex: 999
}));

const MyTradesModalContainer = styled("div")(({}) => ({
  position: "fixed",
  background: "#18181C",
  borderRadius: "16px",
  top: "40%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  maxWidth: "360px",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  zIndex: 1000,
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.25)"
}));

const SharePnlWrapper = styled("div")(({}) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  // height: "464px",
  background: "#222E34",
  borderRadius: "18px",
  flexDirection: "column",
  padding: "26px 17px",
  gap: "12px",
  ".title": {
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "21px",
    color: "#FFFFFF",
    textAlign: "start",
    width: "100%"
  }
}));

const ImageContainter = styled("div")(({}) => ({
  display: "flex",
  width: "100%",
  height: "auto",
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    borderRadius: "16px"
  }
}));

const SocialContainer = styled("div")(({}) => ({
  position: "fixed",
  background: "#29363D",
  borderRadius: "16px",
  top: "90%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  maxWidth: "360px",
  display: "flex",
  gap: "16px",
  zIndex: 1000,
  padding: "20px 30px",
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    borderRadius: "16px"
  }
}));

const MyTradesModal = ({
  onClose,
  imageUrl
}: {
  imageUrl: string;
  onClose: () => void;
}) => {
  const [openSocial, setOpenSocial] = useState(false);

  const handleOpenSocials = () => {
    setOpenSocial(!openSocial);
  };

  // const handleShare = useCallback(async () => {
  //   try {
  //     toast(imageUrl);
  //     const response = await fetch(imageUrl);

  //     if (!response.ok) {
  //       throw new Error("Failed to fetch the image.");
  //     }

  //     const blob = await response.blob();
  //     const file = new File([blob], "pnl-image.jpg", { type: "image/jpg" });

  //     const sharedData = {
  //       title: "Check out this PNL!",
  //       text: "Here's my PNL from trading. Check it out!",
  //       files: [file]
  //     };

  //     if (navigator.canShare && navigator.canShare(sharedData)) {
  //       try {
  //         await navigator.share(sharedData);
  //       } catch (error) {
  //         console.error("Error sharing the image:", error);
  //       }

  //       toast.success("Image shared successfully!");
  //     } else {
  //       const link = document.createElement("a");
  //       link.href = URL.createObjectURL(blob);
  //       link.download = "pnl-image.jpg";
  //       document.body.appendChild(link);
  //       link.click();
  //       document.body.removeChild(link);

  //       toast(
  //         "Sharing is not supported on your device. Image downloaded instead."
  //       );
  //     }
  //   } catch (error) {
  //     toast.error("An error occurred while sharing the image.");
  //     console.error("Error sharing the image:", error);
  //   } finally {
  //     onClose();
  //   }
  // }, [imageUrl, onClose]);
  return (
    <>
      <MyTradesModalWrapper onClick={onClose} />
      <MyTradesModalContainer>
        <SharePnlWrapper>
          <span className="title">Share PNL</span>
          <ImageContainter>
            <img src={imageUrl} alt="share-pnl" />
          </ImageContainter>
          <div
            style={{
              width: "100%",
              height: "70px",
              background: "#FFFFFF",
              borderRadius: "10px",
              padding: "5px 30px 6px 6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "21px"
            }}
          >
            <img src="/mytrades/qr-code.png" alt="share-pnl" style={{}} />
            <p
              style={{
                fontSize: "12px",
                fontWeight: 500,
                color: "#000000"
              }}
            >
              Invite a friend and get $20 in copy trading bonuses
            </p>
          </div>
        </SharePnlWrapper>
        <YellowButton
          onClick={() => {
            handleOpenSocials();
          }}
        >
          Share
        </YellowButton>
        {openSocial && (
          <>
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                backdropFilter: "blur(8px)",
                zIndex: 1000
              }}
            />
            <SocialContainer>
              <div
                onClick={() => {
                  handleOpenSocials();
                  onClose();
                }}
              >
                <ShareSocial
                  title="Share"
                  url={imageUrl}
                  socialTypes={[
                    "facebook",
                    "twitter",
                    "whatsapp",
                    "telegram",
                    "reddit",
                    "email"
                  ]}
                  style={style}
                />
              </div>
            </SocialContainer>
          </>
        )}
      </MyTradesModalContainer>
    </>
  );
};

export default MyTradesModal;
const style = {
  root: {
    position: "fixed",
    background: "#222E34",
    borderRadius: "16px",
    top: "90%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "100%",
    maxWidth: "360px",
    display: "flex",
    flexDirection: "column",
    // gap: "16px",
    zIndex: 1000,
    padding: "20px 30px",
    color: "#BAC2CC"
  },
  copyContainer: {
    background: " #28363D",
    color: "#D6FC3E"
  },

  title: {
    color: "#BAC2CC",
    fontStyle: "normal",
    fontFamily: "DM Sans"
  }
};
