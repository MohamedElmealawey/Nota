import React, { useState } from 'react';
import { FaEye, FaEyeSlash, FaKey } from 'react-icons/fa';

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ password, confirmPassword });
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-[420px] bg-white rounded-2xl p-8 shadow-sm">
        
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 bg-[#EEF2FF] rounded-full flex items-center justify-center text-[#4F46E5]">
            <FaKey className="w-6 h-6 transform -rotate-45" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-[28px] font-bold text-[#111827] mb-2 leading-tight">Set a new password</h2>
          <p className="text-[14px] text-[#4B5563]">Choose a strong password you haven't used before.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          
          <div className="flex flex-col gap-1.5">
            <label htmlFor="newPassword" className="text-[13px] font-semibold text-[#111827]">
              New password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="newPassword"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full px-4 py-3 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB] text-[14px] text-[#111827] outline-none transition-all placeholder:text-[#6B7280]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#4B5563] focus:outline-none"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <p className="text-[12px] text-[#6B7280] mt-0.5">Use 8+ characters with a mix of letters and numbers.</p>
          </div>

          {/* Confirm Password Field */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirmPassword" className="text-[13px] font-semibold text-[#111827]">
              Confirm new password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your new password"
                className="w-full px-4 py-3 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB] text-[14px] text-[#111827] outline-none transition-all placeholder:text-[#6B7280]"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#4B5563] focus:outline-none"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold py-3 rounded-lg text-[15px] transition-colors shadow-sm"
          >
            Update Password
          </button>
        </form>

        <div className="mt-6 text-center">
          <a href="/login" className="text-[14px] font-medium text-[#4F46E5] hover:underline">
            Back to Sign In
          </a>
        </div>

      </div>
    </div>
  );
};

export default ResetPassword;