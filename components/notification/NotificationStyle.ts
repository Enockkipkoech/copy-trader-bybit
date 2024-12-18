import styled from "styled-components";

export const NotificationContainer = styled.div`
  width: 100%;
  height: 100%;
  font-family: "DM Sans";
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 91vh;
`;

export const NotificationHeaderWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  h3 {
    color: #bac2cc;
  }
  p {
    color: #8b9199;
    font-size: 14px;
  }
`;

export const CustomButton = styled.button`
  background: transparent;
  border: none;
  color: #177dff;
  cursor: pointer;
`;

export const TabWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
`;

export const TabBtnStyle = styled.button<{ $isChecked?: boolean }>`
  width: 100%;
  height: 35px;
  background: ${(props) => (props.$isChecked ? "#303f47" : "#222D33")};
  color: ${(props) => (props.$isChecked ? "#ffff" : "#FFFFFF80")};
  font-size: 14px;
  font-family: "DM Sans";
  padding: 8px 16px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
`;
