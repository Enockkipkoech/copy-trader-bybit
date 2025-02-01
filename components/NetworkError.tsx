import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import React, { useEffect, useState } from "react";
import styled from "styled-components";

const NetworkError: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  const handleRetry = () => {
    window.location.reload();
  };

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <OfflineWrappr>
      <DotLottieReact
        src="https://lottie.host/bac9a73c-9169-4d27-bd2f-859dc37b2448/cTQWc4LTCG.lottie"
        loop={false}
        autoplay
      />
      <h1 className="heading">Network Error</h1>
      <span className="message">
        It seems you are offline or have a poor network connection. Please check
        your internet connection and try again.
      </span>
      <button className="button" onClick={handleRetry}>
        Retry
      </button>
    </OfflineWrappr>
  );
};

export default NetworkError;

const OfflineWrappr = styled.div`
  position: flex;
  background-color: #1b262c;
  color: #ffffff;
  text-align: center;
  aligh-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  transition: all 3s ease-in-out;

  ".heading": {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 10px;
  };
  ".message": {
    font-size: 1.2rem;
    font-weight: 400;
  };
  ".button": {
    border: 1px solid #BAC2CC;
    background: transparent;
    padding: 6px 15px !important;
    border-radius: 10px !important;
    color: #ffffff;
    cursor: pointer;
    margin-top: 10px;

    &:active {
      transform: scale(0.98);
      background: #ffffff
  }
`;
