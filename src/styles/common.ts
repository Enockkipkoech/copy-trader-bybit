//all common and reusable styles are defined here, eg common buttons, inputs, etc

import { styled } from "@mui/material";

export const MainWrapper = styled("div")(({}) => ({
  display: "flex",
  flexDirection: "column",
  //update as required
  minHeight: "calc(100vh - 380px)", //calculates the height of the viewport, deduct the nav and footer height,
}));
