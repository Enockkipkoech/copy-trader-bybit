import React from "react";
import { NoDataFoundWrapper } from "./nodatafound-styles";
import NotfoundIcon from "@/public/notfoundIcon";

interface INodatafound {
  imgSrc?: string;
  title?: string;
  description?: string;
  action?: () => void;
  actionText?: string;
  loading?: boolean;
  style?: React.CSSProperties;
}

const NoDataFound: React.FC<INodatafound> = ({
  imgSrc,
  title,
  description,
  action,
  actionText,
  loading,
  style,
}) => {
  return (
    <NoDataFoundWrapper style={style}>
      {imgSrc ? <img src={imgSrc} alt="error" /> : <NotfoundIcon />}
      {title && <h3>{title}</h3>}
      <p>{description || "No data found"}</p>
      {action && (
        <button onClick={action} disabled={loading}>
          {loading ? "wait..." : actionText}
        </button>
      )}
    </NoDataFoundWrapper>
  );
};

export default NoDataFound;
