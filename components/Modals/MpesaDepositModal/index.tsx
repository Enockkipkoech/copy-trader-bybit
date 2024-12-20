import React, { useState } from 'react';
import { 
  ModalContent, 
  ModalOverlay, 
  FormGroup, 
  Label, 
  Input, 
  ContinueButton 
} from './styles';

interface MpesaDepositModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MpesaDepositModal: React.FC<MpesaDepositModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    amount: ''
  });

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submit form data:', formData);
  };

  return (
    <ModalOverlay isOpen={isOpen} onClick={handleOverlayClick}>
      <ModalContent>
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Phone Number</Label>
            <Input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              placeholder="James Juma"
            />
          </FormGroup>
          <FormGroup>
            <Label>Amount (KES)</Label>
            <Input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              placeholder="3400.00"
            />
          </FormGroup>
          <ContinueButton type="submit">
            Continue
          </ContinueButton>
        </form>
      </ModalContent>
    </ModalOverlay>
  );
};

export default MpesaDepositModal;