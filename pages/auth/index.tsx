import React, { useState } from "react";
import { AuthWrapper, TypoGetStarted } from "@/components/Auth/auth-styles";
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
  const [value, setValue] = useState("");
  const [isValid, setIsValid] = useState(true); // Track validity of input
  const [enterOtp, setEnterOtp] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setValue(e.target.value);
    setIsValid(true); // Reset validity on change
  };

  //TODO: Update logic to handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // Validate on submit
    const pattern =
      /^(?:\+254|254|0)(?:(7[0-9]{8})|(11[0-9]{7})|(3[0-9]{8})|(5[0-6][0-9]{7})|(8[0-9]{8})|(6[34][0-9]{7})|(7[0-6][0-9]{7}))$|^[\w-\.]+@([\w-]+\.)+[\w-]{2,}$/;
    const valid = pattern.test(value);
    setIsValid(valid);

    //TODO: Write logic here
    if (valid) {
      router.push("/home");
      console.log("Form submitted with value:", value);
    } else {
      console.error("Invalid input: Form not submitted.");
    }
  };

  return (
    <AuthWrapper>
      <div className="back_button">
        <IconButtons onClick={() => router.push("/")}>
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
        <form onSubmit={handleSubmit}>
          <InputBox $sx={{ marginBottom: "20px" }} $isInputValid={isValid}>
            <MdOutlineEmail />
            <input
              type="text"
              value={value}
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
      </div>
    </AuthWrapper>
  );
};

export default Auth;
