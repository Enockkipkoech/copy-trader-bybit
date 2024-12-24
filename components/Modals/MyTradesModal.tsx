import React from "react";

import { YellowButton } from "../common/common-styles";
import styled from "styled-components";
import toast from "react-hot-toast";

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

// const SocialContainer = styled("div")(({}) => ({
//   position: "fixed",
//   background: "#29363D",
//   borderRadius: "16px",
//   top: "90%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: "100%",
//   maxWidth: "360px",
//   display: "flex",
//   gap: "16px",
//   zIndex: 1000,
//   padding: "20px 30px",
//   "& img": {
//     width: "100%",
//     height: "100%",
//     objectFit: "contain",
//     borderRadius: "16px"
//   }
// }));

const MyTradesModal = ({
  onClose,
  imageUrl
}: {
  imageUrl: string;
  onClose: () => void;
}) => {
  // const [openSocial, setOpenSocial] = React.useState(false);

  // const handleOpenSocials = () => {
  //   setOpenSocial(!openSocial);
  // };

  // const handleDownload = () => {
  //   const imageDonload = imageUrl; // Replace with your dynamic image URL if needed
  //   const link = document.createElement("a");
  //   link.href = imageDonload;
  //   link.download = "pnl.png";
  //   link.click();
  // };

  const handleShare = async () => {
    try {
      // Fetch the image as a Blob
      const response = await fetch(imageUrl);
      const blob = await response.blob();

      // Convert Blob to File
      const file = new File([blob], "pnl-image.jpg", { type: blob.type });

      // Check if sharing is supported
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "Check out this PNL!",
          text: "Here's my PNL from trading. Check it out!",
          files: [file] // Share the image file
        });
      } else {
        toast.error("Sharing is not supported on your device.");
      }
    } catch (error) {
      toast.error("An error occurred while sharing the image.");
      console.error("Error sharing the image:", error);
    } finally {
      // Close the modal regardless of success or failure
      onClose();
    }
  };
  return (
    <>
      <MyTradesModalWrapper />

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
            handleShare();
          }}
        >
          Share
        </YellowButton>
        {/* {openSocial && (
          <SocialContainer>
            <div
              onClick={() => {
                handleOpenSocials();
                handleShare();
                onClose();
              }}
            >
              <GoDownload size={24} />
            </div>
          </SocialContainer>
        )} */}
      </MyTradesModalContainer>
    </>
  );
};

export default MyTradesModal;
