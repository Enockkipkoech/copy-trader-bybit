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
import { useMutation } from "@apollo/client";
import { AUTH_USER_QUERY, AUTH_VERIFY_QUERY } from "@/queries/auth";
import Loader from "@/components/common/Loader";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

const Auth = () => {
  const router = useRouter();
  const [emailPhoneValue, setEmailPhoneValue] = useState("");
  const [isValid, setIsValid] = useState(true); // Track validity of input
  const [isOtpSend, setIsOtpSend] = useState(false);
  const [OtpValue, setOtpValue] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [authUser, { loading: authUserLoading, error: authUserError }] =
    useMutation(AUTH_USER_QUERY);

  const [
    authVerifyOtp,
    { loading: authVerifyOtpLoading, error: authVerifyError },
  ] = useMutation(AUTH_VERIFY_QUERY);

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

  // enable backspace to move to previous input
  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ): void => {
    if (e.key === "Backspace" && !OtpValue[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle authentication with email or phone number
  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const pattern =
        /^(?:\+254|254|0)(?:(7[0-9]{8})|(11[0-9]{7})|(3[0-9]{8})|(5[0-6][0-9]{7})|(8[0-9]{8})|(6[34][0-9]{7})|(7[0-6][0-9]{7}))$|^[\w-\.]+@([\w-]+\.)+[\w-]{2,}$/;
      const valid = pattern.test(emailPhoneValue);
      setIsValid(valid);
      if (!valid) return;

      const { data } = await authUser({
        variables: { data: { phone: emailPhoneValue } },
      });

      console.log("Response:", data.authUser);
      if (data.authUser.status === "success") {
        setIsOtpSend(true); // Set OTP sent state
      } else {
        // console.error("Error occurred:", data.authUser.message);
        console.log("Error:", authUserError);
      }
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (OtpValue.length !== 6) {
        console.error("Invalid OTP length");
        return;
      }

      const { data } = await authVerifyOtp({
        variables: {
          where: {
            token: OtpValue,
            phone: emailPhoneValue,
          },
        },
      });
      console.log("Response:", data.authVerify);

      if (data.authVerify.status === "success") {
        Cookies.set("token", data.authVerify.token, { expires: 1 }); // Expires in 1 day
        localStorage.setItem("token", data.authVerify.token);
        toast.success("Successfully logged in");
        // Redirect to home page
        router.push("/home");
      } else {
        console.log("Error:", authVerifyError);
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error occurred:", error.message);
        toast.error(error.message || "An error occurred, please try again");
      } else {
        console.log("An unknown error occurred");
      }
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
          <form onSubmit={handleVerifyOtp}>
            <OtpWrapper>
              <p style={{ marginTop: "10px" }}>
                A 6-digit OTP code has been sent to&nbsp;{emailPhoneValue},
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
                {authVerifyOtpLoading ? (
                  <Loader loaderMsg="verifying..." />
                ) : (
                  "Verify"
                )}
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
              {authUserLoading ? <Loader loaderMsg="loading..." /> : "Continue"}
            </YellowButton>
          </form>
        )}
      </div>
    </AuthWrapper>
  );
};

export default Auth;
