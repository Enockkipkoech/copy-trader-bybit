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
        lottieSrc="https://lottie.host/9852a992-866b-4aa4-9ddf-b9de20870d4d/SoGxbVJQvN.lottie"
        action={() => {
          setBack(true);
          router.back();
          setBack(false);
          // console.log(res);
        }}
        actionText="Go Back Home"
        loading={back}
      />
    </LayoutWithoutNavbar>
  );
};

export default NotFoundPage;
