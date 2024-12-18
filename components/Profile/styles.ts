import styled from "styled-components";

export const ProfieContainer = styled.div`
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background: #1b262c;
  width: 100%;
  height: 91vh;
  padding-top: 20px;
`;

export const ProfileWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 480px;
  padding: 0 20px;
`;

export const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 25%;
`;

export const HeaderGrid = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  flex-direction: column;
  text-align: center;
  width: 100%;
`;

export const ProfileImage = styled.img`
  width: 100px;
  height: 100px;
  display: flex;
`;

export const ProfileName = styled.h2`
  color: #eff3ff;
  text-align: center;
  font-family: "DM Sans";
  font-size: 18px;
  font-style: normal;
  font-weight: 900;
  line-height: normal;
`;

export const ProfileName2 = styled.h2`
  color: #b5b6c4;
  font-family: "DM Sans";
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const Grid2 = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 60px;
`;

export const GridHeader = styled.div`
  display: flex;
  color: #a4a8ab;
  text-align: center;
  font-family: "DM Sans";
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  width: 100%;
  align-items: start;
  margin-bottom: 8px;
`;

export const GridTab = styled.div`
  display: flex;
  width: 355px;
  height: 52px;
  background: #222e34;
  border-radius: 10px;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  cursor: pointer;
`;

export const GridTabItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  
`;

export const GridTabItem2 = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: center;
  gap: 10px;
  height: auto;
`;

export const GridImage = styled.img`
  width: 24px;
  height: 24px;
`;

export const GridTitle = styled.div`
  color: #a4a8ab;
  font-family: Inter;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const GridTitle2 = styled.div`
  color: #8f94a3;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Inter;
  font-size: 10px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const SubTitle2 = styled.div`
  color: #fff;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Inter;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.4px;
`;

interface IconButtonProps {
  position?: string;
  left?: string;
  right?: string;
  top?: string;
}

export const IconButton2 = styled.button`
  position: relative;
  left: -30px;
  top: 20px;
  background: #222e34;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
`;

export const IconButton3 = styled.button<IconButtonProps>`
  background: #222e34;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  position: ${(props) => props.position || "relative"};
  left: ${(props) => props.left || "auto"};
  right: ${(props) => props.right || "auto"};
  top: ${(props) => props.top || "auto"};
`;

export const SaveButton = styled.button`
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  padding: 15px;
  border-radius: 8px;
  background: #d6fc3e;
  color: #131316;
  cursor: pointer;
  border: none;
  text-align: center;
  font-family: "DM Sans";
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;
