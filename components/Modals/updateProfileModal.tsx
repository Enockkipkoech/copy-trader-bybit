import React from "react";
import styled from "styled-components";

const UpdateProfileModal = () => {
  return <Wrapper>UpdateProfileModal</Wrapper>;
};

export default UpdateProfileModal;

const Wrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(100)",
  width: "100vw",
  height: "100vh",

  ".inner_modal": {
    display: "flex",
    flexDirection: "column",
    background: "#28363D",
  },
}));
