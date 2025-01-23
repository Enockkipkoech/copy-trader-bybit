import React, { useRef, useState, useEffect } from "react";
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
  const [isValid, setIsValid] = useState(true);
  const [isOtpSend, setIsOtpSend] = useState(false);
  const [OtpValue, setOtpValue] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [resendTimer, setResendTimer] = useState<number | null>(10); // Initial countdown value

  const [authUser, { loading: authUserLoading }] = useMutation(AUTH_USER_QUERY);
  const [authVerifyOtp, { loading: authVerifyOtpLoading }] =
    useMutation(AUTH_VERIFY_QUERY);

  //

  // Ensure user is redirected if already logged in
  useEffect(() => {
    const token = Cookies.get("token") || localStorage.getItem("token");

    // Only navigate if the user is authenticated and hasn't already been redirected
    if (token && !authUserLoading) {
      router.push("/copytrading");
    }
  }, [router, authUserLoading]); // Ensure this effect only runs when the router or loading state changes

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setEmailPhoneValue(e.target.value);
    setIsValid(true);
  };

  const handleOtpChange = (index: number, newValue: string): void => {
    const newValueArray = [...OtpValue.split("")];
    newValueArray[index] = newValue;

    if (newValue === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (newValue && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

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

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const pattern =
        /^(?:\+254|254|0)?[17][0-9]{8}$|^[\w-\.]+@([\w-]+\.)+[\w-]{2,}$/;
      const valid = pattern.test(emailPhoneValue);
      setIsValid(valid);
      if (!valid) return;

      const { data } = await authUser({
        variables: { data: { phone: emailPhoneValue } },
      });

      if (data.authUser.status === "success") {
        setIsOtpSend(true);
        toast.success(data.authUser.msg || "OTP sent successfully");
        setResendTimer(60);
      } else {
        toast.error(data.authUser.msg || "Failed to send OTP");
      }
      return data;
    } catch (error) {
      toast.error("An error occurred while authenticating.");
      console.error("Auth Error:", error);
    }
  };

  const {email, token}=router.query;
  //useEffect to check if email and token are present  then setIsOtpSend(true);
  useEffect(() => {
    if(email && token){
      setEmailPhoneValue(email as string);
      setIsOtpSend(true);
      setOtpValue(token as string);
    }
  }, [email, token]);

 



  const handleVerifyOtp = async (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    try {
      if (OtpValue.length !== 6) {
        toast.error("OTP must be 6 digits");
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

      if (data.authVerify.status === "success") {
        const token = data.authVerify.token;
        Cookies.set("token", token, { expires: 1 });
        localStorage.setItem("token", token);

        toast.success("Successfully logged in");

        // Delay navigation to allow token persistence
        setTimeout(() => {
          router.push("/copytrading");
        }, 1000);
      } else {
        toast.error(
          data.authVerify.msg ||
            "An error occurred during verification, please try again"
        );
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(
          error.message ||
            "An error occurred during verification, please try again"
        );
      } else {
        console.error("Verify Error:", error);
      }
    }
  };

  //handle resend
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleResend = async (e: any) => {
    try {
      //reset otp value
      setOtpValue("");
      const data = await handleAuth(e);
      console.log("resend data", data);
      if (data.authUser.status !== "success") {
        toast.error(data.authUser.msg || "Failed to send OTP");
      }
    } catch (error) {
      console.error("an error occurred, please try again", error);
    }
  };

  useEffect(() => {
    if (resendTimer && resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer((prev) => prev! - 1); // Decrement timer
      }, 1000);

      return () => clearTimeout(timer); // Cleanup timeout on change/unmount
    }

    if (resendTimer === 0) {
      setResendTimer(null); // Reset state when countdown ends
    }
  }, [resendTimer]);

  // track if otpvalue is 6 digits and verify automatically
  useEffect(() => {
    if (OtpValue.length === 6) {
      handleVerifyOtp();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [OtpValue]);

  return (
    <AuthWrapper>
      <div className="back_button">
        <IconButtons
          onClick={() => {
            if (isOtpSend) {
              setIsOtpSend(false);
            } else {
              window.location.href = "https://dollarsapp.ai";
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
                A 6-digit OTP code has been sent to {emailPhoneValue}. Enter the
                code to continue.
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
                    onWheel={(e) => (e.target as HTMLInputElement).blur()}
                    // onClick={() => {
                    //   const inputElement = document.querySelector(
                    //     "input"
                    //   ) as HTMLInputElement;
                    //   if (inputElement) {
                    //     inputElement.focus(); // Focus on the input
                    //     inputElement.scrollIntoView({
                    //       behavior: "smooth", // Scroll smoothly to the input
                    //       block: "center" // Center the input in the viewport
                    //     });
                    //   }
                    // }}
                  />
                ))}
              </OtpInputBox>
              <YellowButton
                $sx={{ width: "100%", marginTop: "24px" }}
                type="submit"
                disabled={OtpValue.length !== 6 || authVerifyOtpLoading}
              >
                {authVerifyOtpLoading ? (
                  <Loader loaderMsg="verifying..." />
                ) : (
                  "Verify"
                )}
              </YellowButton>
              <div className="auth-resend-container">
                <p>Didn’t receive the code?</p>&nbsp;
                <p
                  className={`resendBtnAstext ${
                    resendTimer ? "disabled" : "enabled"
                  }`}
                  role="button"
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  onClick={(e: any) => {
                    if (!resendTimer) {
                      handleResend(e);
                    }
                  }}
                >
                  {resendTimer ? `Resend in ${resendTimer}s` : "Resend OTP"}
                </p>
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
                onClick={() => {
                  const inputElement = document.querySelector(
                    "input"
                  ) as HTMLInputElement;
                  if (inputElement) {
                    inputElement.focus(); // Focus on the input
                    inputElement.scrollIntoView({
                      behavior: "smooth", // Scroll smoothly to the input
                      block: "center", // Center the input in the viewport
                    });
                  }
                }}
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
