"use client";
import { useState } from "react";
import Image from "next/image";
import { PineconeLogo } from "./icon/PineconeLogo";
import { Step1 } from "./components/Step1";
import { Step2 } from "./components/Step2";
import { Step3 } from "./components/Step3";
import { Step4 } from "./components/Step4";
export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [firstNameError, setFirstNameError] = useState("");
  const [firstName, setFirstName] = useState("");

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  // 1. ДУТУУ БАЙСАН STATE-ҮҮДИЙГ НЭМЭВ
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [dateError, setDateError] = useState("");

  const [profileImage, setProfileImage] = useState(null);
  const [imageError, setImageError] = useState("");

  // Зураг сонгох ба устгах функцүүд
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
      setImageError("");
    }
  };

  const handleRemoveImage = () => {
    setProfileImage(null);
  };

  const handleFirstNameChange = (e) => {
    const value = e.target.value;
    setFirstName(value);

    if (value === "") {
      setFirstNameError("");
      return;
    }

    const allowedChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let isInvalid = false;

    for (let i = 0; i < value.length; i++) {
      const char = value[i];
      if (!allowedChars.includes(char)) {
        isInvalid = true;
        break;
      }
    }

    if (isInvalid === true) {
      setFirstNameError(
        "First name cannot contain special characters or numbers"
      );
    } else {
      setFirstNameError("");
    }
  };

  const handleNext = () => {
    // 1. STEP 1 ШАЛГАЛТ
    if (currentStep === 1) {
      if (firstName === "" || firstNameError !== "") {
        setFirstNameError(
          "First name cannot contain special characters or numbers"
        );
        return;
      }
    }

    // 2. STEP 2 ШАЛГАЛТ
    if (currentStep === 2) {
      let hasError = false;

      if (!email.includes("@")) {
        setEmailError("Please provide a valid email address.");
        hasError = true;
      } else {
        setEmailError("");
      }

      if (!phone || isNaN(phone)) {
        setPhoneError("Please enter a valid phone number.");
        hasError = true;
      } else {
        setPhoneError("");
      }

      if (!password) {
        setPasswordError("Password is required.");
        hasError = true;
      } else {
        setPasswordError("");
      }

      if (password !== confirmPassword || !confirmPassword) {
        setConfirmPasswordError("Passwords do not match. Please try again.");
        hasError = true;
      } else {
        setConfirmPasswordError("");
      }

      if (hasError) return;
    }

    // 2. ЗАСАН ХЭСЭГ: STEP 3 ШАЛГАЛТЫГ handleNext ФУНКЦ ДОТОР НҮҮЛГЭЖ ОРУУЛАВ
    if (currentStep === 3) {
      let hasError = false;

      if (!dateOfBirth) {
        setDateError("Please select your date of birth.");
        hasError = true;
      } else {
        setDateError("");
      }

      if (!profileImage) {
        setImageError("Please upload a profile image.");
        hasError = true;
      } else {
        setImageError("");
      }

      if (hasError) return;
    }

    // Ямар ч алдаагүй бол дараагийн алхам руу шилжинэ
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <div
        className={`w-[480px] bg-white flex flex-col items-center justify-between p-8 rounded-2xl shadow-sm transition-all ${
          currentStep === 4 ? "h-auto gap-2" : "min-h-[655px]"
        }`}
      >
        {currentStep <= 3 && (
          <div className="w-[416px] h-[129px] gap-[8px] flex flex-col">
            <PineconeLogo />
            <p className="font-semibold text-[26px] text-[#202124]">
              Join Us! 😎
            </p>
            <p className="text-lg font-normal text-[#8E8E8E]">
              Please provide all current information accurately.
            </p>
          </div>
        )}

       {currentStep === 1 && (
  <Step1
    firstName={firstName}
    handleFirstNameChange={handleFirstNameChange}
    firstNameError={firstNameError}
  />
)}
{currentStep === 2 && (
  <Step2
    email={email}
    setEmail={setEmail}
    emailError={emailError}
    phone={phone}
    setPhone={setPhone}
    phoneError={phoneError}
    password={password}
    setPassword={setPassword}
    passwordError={passwordError}
    confirmPassword={confirmPassword}
    setConfirmPassword={setConfirmPassword}
    confirmPasswordError={confirmPasswordError}
  />
)}
{currentStep === 3 && (
          <Step3
            dateOfBirth={dateOfBirth}
            setDateOfBirth={setDateOfBirth}
            dateError={dateError}
            profileImage={profileImage}
            handleImageChange={handleImageChange}
            handleRemoveImage={handleRemoveImage}
            imageError={imageError}
          />
        )}
 
{currentStep === 4 && <Step4 />}

        {/* 4. ЗАСАН ХЭСЭГ: ТОБЧНЫ БИЧГИЙГ STEP 3 ДЭЭР SUBMIT 3/3 > БОЛГОВ */}
        {currentStep <= 3 && (
          <div className="w-[416px] flex gap-2">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="px-6 h-[44px] border border-[#CBD5E1] text-black rounded-[8px] font-medium flex items-center gap-1"
              >
                &lt; Back
              </button>
            )}

            <button
              className="flex-1 h-[44px] bg-black text-white rounded-lg flex items-center justify-center gap-1 font-medium"
              onClick={handleNext}
            >
              {currentStep === 3 ? (
                <span>Submit 3/3 &gt;</span>
              ) : (
                <span>Continue {currentStep}/3 &gt;</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}