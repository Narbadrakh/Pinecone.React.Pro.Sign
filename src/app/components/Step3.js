export const Step3 = ({
  dateOfBirth,
  setDateOfBirth,
  dateError,
  profileImage,
  handleImageChange,
  handleRemoveImage,
  imageError,
}) => {
  return (
    <div className="w-[416px] flex flex-col gap-3">
      {/* Date of birth */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Date of birth <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
          className={`p-3 border rounded-[8px] outline-none ${
            dateError ? "border-red-500" : "border-[#CBD5E1]"
          }`}
        />
        {dateError && (
          <span className="text-xs text-red-500">{dateError}</span>
        )}
      </div>

      {/* Profile image */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Profile image <span className="text-red-500">*</span>
        </label>

        {!profileImage ? (
          <label className="h-[180px] bg-[#F4F4F5] rounded-[8px] flex flex-col items-center justify-center gap-2 cursor-pointer border border-dashed border-gray-300">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm">
              <svg
                className="w-4 h-4 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 002-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-sm font-medium text-gray-700">
              Add image
            </span>
          </label>
        ) : (
          <div className="relative h-[180px] w-full rounded-[8px] overflow-hidden">
            <img
              src={profileImage}
              alt="Profile Preview"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 w-6 h-6 bg-black/60 text-white rounded-full flex items-center justify-center text-xs hover:bg-black transition-all"
            >
              ✕
            </button>
          </div>
        )}
        {imageError && (
          <span className="text-xs text-red-500">{imageError}</span>
        )}
      </div>
    </div>
  );
};