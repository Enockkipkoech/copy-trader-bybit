import React from "react";
import { NoDataFoundWrapper } from "./nodatafound-styles";
import NotfoundIcon from "@/public/notfoundIcon";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

interface INodatafound {
  imgSrc?: string;
  title?: string;
  description?: string;
  action?: () => void;
  actionText?: string;
  loading?: boolean;
  style?: React.CSSProperties;
  lottieSrc?: string;
}

const NoDataFound: React.FC<INodatafound> = ({
  title,
  description,
  action,
  actionText,
  loading,
  style,
  lottieSrc,
  imgSrc,
}) => {
  return (
    <NoDataFoundWrapper
      style={style}
      $lottieSrc={lottieSrc}
      $title={title}
      $description={description}
    >
      {lottieSrc ? (
        <div className="lottie-container">
          <DotLottieReact src={lottieSrc} loop={false} autoplay />
        </div>
      ) : imgSrc ? (
        <img src={imgSrc} alt="error" />
      ) : (
        <NotfoundIcon />
      )}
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
