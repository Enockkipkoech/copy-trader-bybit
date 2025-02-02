import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import React, { useEffect, useState } from "react";
import NoDataFound from "./NoDataFound";
import { useRouter } from "next/router";

const NetworkError: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [back, setBack] = useState(false);

  const router = useRouter();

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
    <NoDataFound
      description="Seems like you have a network problem"
      lottieSrc="https://lottie.host/bac9a73c-9169-4d27-bd2f-859dc37b2448/cTQWc4LTCG.lottie"
      action={() => {
        setBack(true);
        router.back();
        setBack(false);
        // console.log(res);
      }}
      // imgSrc="/404.svg"
      actionText="Refresh"
      loading={back}
    />
  );
};

export default NetworkError;
<DotLottieReact
  src="https://lottie.host/bac9a73c-9169-4d27-bd2f-859dc37b2448/cTQWc4LTCG.lottie"
  loop
  autoplay
/>;


