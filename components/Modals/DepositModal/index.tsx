import React, { useState } from "react";
import { HiChevronRight } from "react-icons/hi2";
import {
  ModalContent,
  ModalOverlay,
  OptionButton,
  OptionText,
  SelectText,
} from "./styles";
import MpesaDepositModal from "../MpesaDepositModal";
import { useRouter } from "next/navigation";

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DepositModal: React.FC<DepositModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [isMpesaModalOpen, setIsMpesaModalOpen] = useState(false);
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleMpesaClick = () => {
    setIsMpesaModalOpen(true);
    onClose();
  };

  const handleMpesaModalClose = () => {
    setIsMpesaModalOpen(false);
  };

  const handleCryptoClick = () => {
    onClose();
    router.push("/cryptodeposit");
  };

  return (
    <>
      <ModalOverlay isOpen={isOpen} onClick={handleOverlayClick}>
        <ModalContent>
          <OptionButton onClick={handleMpesaClick}>
            <OptionText>Deposit via MPESA</OptionText>
            <SelectText>
              Select <HiChevronRight size={16} strokeWidth={2} />
            </SelectText>
          </OptionButton>
          <OptionButton onClick={handleCryptoClick}>
            <OptionText>Deposit via Crypto</OptionText>
            <SelectText>
              Select <HiChevronRight size={16} strokeWidth={2} />
            </SelectText>
          </OptionButton>
        </ModalContent>
      </ModalOverlay>
      <MpesaDepositModal
        isOpen={isMpesaModalOpen}
        onClose={handleMpesaModalClose}
      />
    </>
  );
};

export default DepositModal;
