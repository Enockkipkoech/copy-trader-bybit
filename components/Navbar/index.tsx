import React from "react";
import { NavbarWrapper } from "./navbar-styles";
import { IoChevronBackOutline, IoNotificationsOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi";
import { useRouter } from "next/router";
import { IconButtons } from "../common/common-styles";

const Navbar = () => {
  const router = useRouter();
  return (
    <NavbarWrapper>
      <IconButtons className="back_button" onClick={() => router.back()}>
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
