import React from "react";
import styled, { keyframes } from "styled-components";
import { RiLoader4Fill } from "react-icons/ri";

// Define the animation for the spinner
const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

// Styled container for the loader
const LoaderContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;
  gap: 6px;
`;

// Styled spinner with animation
const Spinner = styled(RiLoader4Fill)<{ color?: string }>`
  font-size: 30px;
  animation: ${spin} 1s linear infinite;
  color: ${(props) => props.color || "#000"}; /* Default color is black */
`;

interface LoaderProps {
  loaderMsg?: string;
  color?: string; // New prop to control the color of the spinner
}
/**
 * @param loaderMsg Message to display below the spinner
 * @param color Color of the spinner
 * @returns
 */
const Loader: React.FC<LoaderProps> = ({ loaderMsg, color }) => {
  return (
    <LoaderContainer>
      <Spinner color={color} />
      {loaderMsg && loaderMsg.trim() !== "" && (
        <p style={{ color: color ? color : "#000" }}>{loaderMsg}</p>
      )}
    </LoaderContainer>
  );
};

export default Loader;
