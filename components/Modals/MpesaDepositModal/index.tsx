import React, { useState, useEffect, useRef } from "react";
import { ModalContent, ModalOverlay, FormGroup, Label, Input } from "./styles";
import { useMutation } from "@apollo/client";
import { MpesaDepositMutation } from "@/queries/mpesa-txns";
import toast from "react-hot-toast";
import Loader from "@/components/common/Loader";
import { YellowButton } from "@/components/common/common-styles";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";

interface MpesaDepositModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const phonePattern = /^(?:\+254|254|0)?[17][0-9]{8}$/;

const MpesaDepositModal: React.FC<MpesaDepositModalProps> = ({
  isOpen,
  onClose,
}) => {
  //use auth hook
  const { user } = useAuth();

  const [mpesaDeposit, { loading }] = useMutation(MpesaDepositMutation);
  const [isPhoneValid, setIsPhoneValid] = useState(true);
  const [isAmountValid, setIsAmountValid] = useState(true);
  const [formData, setFormData] = useState({
    phone: user?.phone || "",
    amount: "",
  });
  const debounceRef = useRef<NodeJS.Timeout | null>(null); // Ref to store the debounce timer ID

  useEffect(() => {
    if (user?.phone) {
      setFormData((prev) => ({ ...prev, phone: user.phone }));
    }
  }, [user?.phone]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      //reset form data
      setFormData({ phone: user?.phone || "", amount: "" });
      onClose();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const sanitizedValue = value.replace(/\s+/g, ""); // Remove spaces

    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? formatAmount(sanitizedValue) : sanitizedValue,
    }));

    // Validate phone number
    if (name === "phone") {
      setIsPhoneValid(true); // Reset validation status

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        setIsPhoneValid(phonePattern.test(sanitizedValue)); // Update validation status
      }, 500); // 500ms debounce delay
    }

    if (name === "amount") {
      const amount = Number(sanitizedValue.replace(/,/g, ""));
      setIsAmountValid(!isNaN(amount) && amount >= 1 && amount <= 50000);
    }
  };

  // Format amount input with commas for display purposes
  const formatAmount = (value: string) => {
    // Remove non-numeric characters and return as a formatted string
    const formattedValue = value.replace(/\D/g, "");
    return Number(formattedValue).toLocaleString();
  };

  const validateForm = () => {
    // Validate phone number
    const isPhoneValid = phonePattern.test(formData.phone);
    setIsPhoneValid(isPhoneValid);
    if (!isPhoneValid) return "Please enter a valid phone number";

    // Validate amount
    const amount = Number(formData.amount.replace(/,/g, "")); // Remove commas for validation
    const isAmountValid = !isNaN(amount) && amount >= 1 && amount <= 50000;
    setIsAmountValid(isAmountValid);
    if (!isAmountValid) return "Please enter a valid amount (1-50,000 KES)";

    // Ensure no empty fields
    if (!formData.phone || !formData.amount) return "Please fill in all fields";
    return null;
  };

  const handleMpesaDeposit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      const { data } = await mpesaDeposit({
        variables: {
          data: {
            phone: formData.phone,
            amount: formData.amount.replace(/,/g, ""), // Remove commas for submission
          },
        },
      });

      if (data.mpesaDeposit.success) {
        setFormData({ phone: user?.phone || "", amount: "" });
        toast.success(
          data.mpesaDeposit.message || "Mpesa deposit initiated successfully",
          { duration: 5000 }
        );
      } else {
        toast.error(
          data.mpesaDeposit.message ||
            "An error occurred. Please try again later"
        );
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again later"
      );
    }
  };

  return (
    <ModalOverlay isOpen={isOpen} onClick={handleOverlayClick}>
      <ModalContent>
        <form onSubmit={handleMpesaDeposit}>
          <FormGroup>
            <Label
              style={{
                color: isPhoneValid ? "" : "red",
              }}
            >
              {isPhoneValid ? "Phone Number" : "Invalid Phone number"}
            </Label>
            <Input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter phone number"
              disabled={loading}
              $isInputValid={isPhoneValid}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label
              style={{
                color: isAmountValid ? "" : "red",
              }}
            >
              {isAmountValid
                ? "Amount (KES)"
                : "Please deposit an amount between 1 KES and 50,000 KES"}
            </Label>
            <Input
              type="text"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              placeholder="Enter amount"
              disabled={loading}
              $isInputValid={isAmountValid}
              required
            />
          </FormGroup>

          <YellowButton
            type="submit"
            disabled={loading || !isAmountValid || !isPhoneValid}
          >
            {loading ? <Loader loaderMsg="loading..." /> : "Continue"}
          </YellowButton>
        </form>
      </ModalContent>
    </ModalOverlay>
  );
};

export default MpesaDepositModal;
