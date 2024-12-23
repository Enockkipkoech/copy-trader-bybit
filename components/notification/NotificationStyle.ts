import styled from "styled-components";

export const NotificationContainer = styled.div`
  width: 100%;
  height: 100%;
  font-family: "DM Sans";
  display: flex;
  flex-direction: column;
  gap: 20px;
  // height: 91vh;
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

export const NotificationItemContainer = styled.div`
  font-family: "DM Sans";
  display: flex;
  flex-direction: column;
  gap: 10px;
  h4 {
    color: #ffffff40;
  }
`;

export const NotificationCard = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px 0;
  gap: 10px;
  cursor: pointer;

  p {
    font-size: 14px;
    color: #8b9199;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
`;

export const NotificationCardTitleWrapper = styled.div<{ $isRead?: boolean }>`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  h5 {
    position: relative;
    padding-left: 20px;
    color: #ffffff;
    font-weight: 600;
    font-size: 16px;
    &:before {
      content: "";
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      display: block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background-color: ${(props) => (props.$isRead ? "#8b9199" : "#177dff")};
    }
  }
  p {
    color: #8b9199;
    font-size: 12px;
    font-weight: 700;
  }
`;

export const SingleNotificationContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  p {
    color: #8b9199;
    font-size: 14px;
  }
`;

export const NotificationNotFoundText = styled.p`
  color: #8b9199;
  font-size: 14px;
  text-align: center;
  margin-top: 20px;
`;
