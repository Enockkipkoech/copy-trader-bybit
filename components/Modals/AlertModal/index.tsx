import React, { useEffect } from "react";
import { AlertModalWrapper } from "./alertmodal-styles";
import { YellowButton } from "@/components/common/common-styles";
import Loader from "@/components/common/Loader";
import { IoCloseSharp } from "react-icons/io5";

interface AlertModalProps {
  /**
   * The header or title of the modal.
   */
  header: string;

  /**
   * The message body of the modal.
   */
  message: string;

  /**
   * A function to handle the confirmation action when the user clicks the button.
   */
  onConfirm: () => void;

  /**
   * A function to close the modal when the user clicks the close button.
   */
  onClose: () => void;

  /**
   * The text displayed on the confirmation button when not loading.
   */
  buttontext: string;

  /**
   * An optional flag to show a loading state in the button. Defaults to false.
   */
  isloading?: boolean;

  /**
   * The message to display alongside the loader, visible when `isloading` is true.
   */
  loaderMessage?: string;

  /**
   * An optional image URL to display in the modal.
   */
  imageSrc?: string;
}

/**
 * A modal component that displays an alert message with an optional image and a confirmation button.
 * It handles loading state and can be used to prompt users to take an action (e.g., updating their profile).
 *
 * @param {AlertModalProps} props - The props for the AlertModal component.
 * @returns {JSX.Element} The rendered AlertModal component.
 */

const AlertModal = ({
  header,
  message,
  onConfirm,
  onClose,
  buttontext,
  isloading,
  loaderMessage,
  imageSrc,
}: AlertModalProps): JSX.Element => {
  return (
    <AlertModalWrapper
      role="dialog"
      aria-labelledby="alert-modal-header"
      aria-describedby="alert-modal-message"
      aria-modal="true"
    >
      <div className="inner_modal">
        <button
          className="cancel_btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <IoCloseSharp />
        </button>
        {imageSrc && <img src={imageSrc} alt="Alert" />}
        <article>
          <h2 id="alert-modal-header">{header}</h2>
          <p id="alert-modal-message">{message}</p>
        </article>
        <YellowButton
          onClick={onConfirm}
          $sx={{
            width: "95%",
            marginTop: "20px",
            height: "45px",
          }}
        >
          {isloading ? <Loader loaderMsg={loaderMessage} /> : buttontext}
        </YellowButton>
      </div>
    </AlertModalWrapper>
  );
};

export default AlertModal;
