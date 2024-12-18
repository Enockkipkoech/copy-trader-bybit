import React from "react";
import {
  ImageContainter,
  MyTradesModalContainer,
  MyTradesModalWrapper,
  SharePnlWrapper
} from "./styles";
import { YellowButton } from "../common/common-styles";

const MyTradesModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <>
      <MyTradesModalWrapper />
      <MyTradesModalContainer>
        <SharePnlWrapper>
          <span className="title">Share PNL</span>
          <ImageContainter>
            <img src="/mytrades/pnl.png" alt="share-pnl" style={{}} />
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
            onClose();
          }}
        >
          Share
        </YellowButton>
      </MyTradesModalContainer>
    </>
  );
};

export default MyTradesModal;
