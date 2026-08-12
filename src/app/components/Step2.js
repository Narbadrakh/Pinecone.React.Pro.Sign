export const Step2 = ({
  email,
  setEmail,
  emailError,
  phone,
  setPhone,
  phoneError,
  password,
  setPassword,
  passwordError,
  confirmPassword,
  setConfirmPassword,
  confirmPasswordError,
}) => {
  return (
    <div className="w-full flex flex-col gap-3">
      {/* EMAIL */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`p-3 border rounded-[8px] outline-none ${
            emailError ? "border-red-500" : "border-[#CBD5E1]"
          }`}
        />
        {emailError && (
          <span className="text-xs text-red-500">{emailError}</span>
        )}
      </div>

      {/* PHONE NUMBER */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Phone number <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={`p-3 border rounded-[8px] outline-none ${
            phoneError ? "border-red-500" : "border-[#CBD5E1]"
          }`}
        />
        {phoneError && (
          <span className="text-xs text-red-500">{phoneError}</span>
        )}
      </div>

      {/* PASSWORD */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Password <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`p-3 border rounded-[8px] outline-none ${
            passwordError ? "border-red-500" : "border-[#CBD5E1]"
          }`}
        />
        {passwordError && (
          <span className="text-xs text-red-500">{passwordError}</span>
        )}
      </div>

      {/* CONFIRM PASSWORD */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Confirm password <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={`p-3 border rounded-[8px] outline-none ${
            confirmPasswordError ? "border-red-500" : "border-[#CBD5E1]"
          }`}
        />
        {confirmPasswordError && (
          <span className="text-xs text-red-500">
            {confirmPasswordError}
          </span>
        )}
      </div>
    </div>
  );
};