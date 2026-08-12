export const Step1 = ({ firstName, handleFirstNameChange, firstNameError }) => {
  return (
    <div className="gap-3 flex flex-col">
      {/* FIRST NAME */}
      <div className="w-[416px] gap-1 flex flex-col">
        <label className="text-sm font-semibold">
          First name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Your first name"
          value={firstName}
          onChange={handleFirstNameChange}
          className={`p-3 border rounded-[8px] outline-none transition-all ${
            firstNameError ? "border-red-500" : "border-[#CBD5E1]"
          }`}
        />
        {firstNameError && (
          <span className="text-xs text-red-500">{firstNameError}</span>
        )}
      </div>

      {/* LAST NAME */}
      <div className="w-[416px] h-[68px] gap-1 flex flex-col">
        <label className="text-sm font-semibold">
          Last name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Your last name"
          className="p-3 border border-[#CBD5E1] rounded-[8px]"
        />
      </div>

      {/* USERNAME */}
      <div className="w-[416px] h-[68px] gap-1 flex flex-col">
        <label className="text-sm font-semibold">
          Username <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Your user name"
          className="p-3 border border-[#CBD5E1] rounded-lg"
        />
      </div>
    </div>
  );
};