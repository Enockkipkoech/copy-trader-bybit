import React, { useRef, useState } from "react";
import {
  AuthWrapper,
  OtpInputBox,
  OtpWrapper,
  TypoGetStarted,
} from "@/components/Auth/auth-styles";
import {
  IconButtons,
  InputBox,
  YellowButton,
} from "@/components/common/common-styles";
import { FaArrowLeftLong } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { useRouter } from "next/router";

const Auth = () => {
  const router = useRouter();
  const [emailPhoneValue, setEmailPhoneValue] = useState("");
  const [isValid, setIsValid] = useState(true); // Track validity of input
  const [isOtpSend, setIsOtpSend] = useState(false);
  const [OtpValue, setOtpValue] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setEmailPhoneValue(e.target.value);
    setIsValid(true); // Reset validity on change
  };

  const handleOtpChange = (index: number, newValue: string): void => {
    const newValueArray = [...OtpValue.split("")];

    // Update the value at the current index
    newValueArray[index] = newValue;

    // Handle focusing based on new value
    if (newValue === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (newValue && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Update the OTP value state
    setOtpValue(newValueArray.join(""));
  };

  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ): void => {
    if (e.key === "Backspace" && !OtpValue[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpSend = () => {
    setIsOtpSend(true); // Set OTP sent state
  };

  const handleAuth = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const pattern =
      /^(?:\+254|254|0)(?:(7[0-9]{8})|(11[0-9]{7})|(3[0-9]{8})|(5[0-6][0-9]{7})|(8[0-9]{8})|(6[34][0-9]{7})|(7[0-6][0-9]{7}))$|^[\w-\.]+@([\w-]+\.)+[\w-]{2,}$/;
    const valid = pattern.test(emailPhoneValue);
    setIsValid(valid);

    if (valid) {
      handleOtpSend();
      console.log("OTP sent to:", emailPhoneValue);
    } else {
      console.error("Invalid input: Form not submitted.");
    }
  };

  const handleOtpSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (OtpValue.length === 6) {
      // Validate OTP here (e.g., by sending to the backend)
      console.log("OTP submitted:", OtpValue);
      router.push("/home"); // Proceed after successful OTP verification
    } else {
      console.error("OTP is incomplete.");
    }
  };

  return (
    <AuthWrapper>
      <div className="back_button">
        <IconButtons
          onClick={() => {
            if (isOtpSend) {
              setIsOtpSend(false);
            } else {
              router.push("/");
            }
          }}
        >
          <FaArrowLeftLong />
        </IconButtons>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          margin: "auto",
        }}
      >
        <TypoGetStarted>Let’s Get Started</TypoGetStarted>
        {isOtpSend ? (
          <form onSubmit={handleOtpSubmit}>
            <OtpWrapper>
              <p style={{ marginTop: "10px" }}>
                A 6-digit OTP code has been sent to&nbsp;{emailPhoneValue}
                &nbsp;Enter the code to continue.
              </p>
              <p style={{ marginTop: "24px" }}>Enter OTP</p>
              <OtpInputBox style={{ marginTop: "16px" }}>
                {[...Array(6)].map((_, index) => (
                  <input
                    key={index}
                    type="number"
                    placeholder="-"
                    inputMode="numeric"
                    value={OtpValue[index] || ""}
                    maxLength={1}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    onWheel={(e) => (e.target as HTMLInputElement).blur()} // Prevent scroll zooming
                  />
                ))}
              </OtpInputBox>
              <YellowButton
                $sx={{ width: "100%", marginTop: "24px" }}
                type="submit"
              >
                Verify
              </YellowButton>
              <div
                style={{
                  marginTop: "24px",
                  display: "flex",
                  alignItems: "baseline",
                }}
              >
                <p>Didn&#39;t receive the code?</p>&nbsp;
                <p className="resendBtnAstext">Resend OTP</p>
              </div>
            </OtpWrapper>
          </form>
        ) : (
          <form onSubmit={handleAuth}>
            <InputBox $sx={{ marginBottom: "20px" }} $isInputValid={isValid}>
              <MdOutlineEmail />
              <input
                type="text"
                value={emailPhoneValue}
                onChange={handleChange}
                placeholder="Email/Phone Number"
                aria-label="Enter email or phone number"
                required
              />
            </InputBox>
            <YellowButton $sx={{ width: "100%" }} type="submit">
              Continue
            </YellowButton>
          </form>
        )}
      </div>
    </AuthWrapper>
  );
};

export default Auth;
