import React from "react";
import { NavbarWrapper } from "./navbar-styles";
import { IoChevronBackOutline, IoNotificationsOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi";
import { useRouter } from "next/router";
import { IconButtons } from "../common/common-styles";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";

const Navbar = () => {
  const { previousPath } = useAuth();
  const router = useRouter();

  //router.back() will take the user to the previous page
  //but disable it if previous is auth page
  const handleBack = () => {
    if (previousPath.current === "/auth") {
      router.push("/");
    } else {
      router.back();
    }
  };

  console.log("previousPath", previousPath.current);

  return (
    <NavbarWrapper>
      <IconButtons className="back_button" onClick={handleBack} role="button">
        <IoChevronBackOutline size={22} />
      </IconButtons>
      <div className="right_side">
        <IconButtons onClick={() => router.push("/notifications")}>
          <IoNotificationsOutline size={22} />
        </IconButtons>
        <IconButtons onClick={() => router.push("/profile")}>
          <HiOutlineUser size={22} />
        </IconButtons>
      </div>
    </NavbarWrapper>
  );
};

export default Navbar;
