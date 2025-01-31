import styled from "styled-components";

export const Container = styled.div({
  position: "relative",
  background: "rgba(255, 255, 255, 0.12)",
  backdropFilter: "blur(80px)",
  borderRadius: "16px",
  padding: "18px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  minHeight: "100px",
  height: "100%",
  "::before": {
    content: '""',
    position: "absolute",
    width: "60px",
    height: "60px",
    background: "#0034ff",
    filter: "blur(45px)",
    borderRadius: "50%",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: -1,
    opacity: 0.3,
  },
});

export const ContentWrapper = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  position: "relative",
  zIndex: 2,
  width: "calc(100% - 85px)",
});

export const SubTitle = styled.span({
  color: "#7893a3",
  fontSize: "13px",
  fontWeight: 500,
});

export const Title = styled.h2({
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "20.6px",
  margin: 0,
});

export const ImageWrapper = styled.div({
  display: "flex",
  width: "75px",
  height: "75px",
  borderRadius: "50%",
  background: "#1b262c",
  img: {
    borderRadius: "50%",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    background: "#1b262c",
  },
});
