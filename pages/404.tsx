import LayoutWithoutNavbar from "@/components/LayoutWithoutNavbar";
import NoDataFound from "@/components/NoDataFound";
import { useRouter } from "next/router";
import React, { useState } from "react";
// import Link from "next/link";

const NotFoundPage = () => {
  const [back, setBack] = useState(false);

  const router = useRouter();

  return (
    <LayoutWithoutNavbar>
      <NoDataFound
        description="Page Not Found"
        lottieSrc="https://lottie.host/7313f907-67cf-4583-ab70-cdfa5c7c79ab/IiICo0kFAj.lottie"
        action={() => {
          setBack(true);
          router.back();
          setBack(false);
          // console.log(res);
        }}
        // imgSrc="/404.svg"
        actionText="Go Back Home"
        loading={back}
      />
    </LayoutWithoutNavbar>
  );
};

export default NotFoundPage;
