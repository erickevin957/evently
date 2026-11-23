"use client";

import React from "react";

interface GoogleCodeStepProps {
  email: string;
  code: string;
  setCode: (code: string) => void;
  errorMessage: string;
  setErrorMessage: (msg: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onTryAnotherWay?: () => void;
  isLoading: boolean;
  isDark?: boolean;
  linkColor?: string;
  textSecondary?: string;
  textPrimary?: string;
  subtext?: string;
}

export default function GoogleCodeStep({
  email,
  code,
  setCode,
  errorMessage,
  setErrorMessage,
  onSubmit,
  onTryAnotherWay,
  isLoading,
  isDark = true,
  linkColor = isDark ? "text-[#A8C7FA]" : "text-[#0B57D0]",
  textSecondary = isDark ? "text-[#C4C7C5]" : "text-[#444746]",
  textPrimary = isDark ? "text-[#E3E3E3]" : "text-[#1F1F1F]",
  subtext,
}: GoogleCodeStepProps) {
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col justify-center animate-fadeIn">
      {/* Description text */}
      <p className={`text-[15px] sm:text-base font-normal leading-normal ${textPrimary}`}>
        {subtext || (
          <>
            An email with a verification code was just sent to{" "}
            <span className="font-medium">
              {email.includes("@") ? email : `${email}@gmail.com`}
            </span>
          </>
        )}
      </p>

      {/* Material Outlined Input with Floating Label */}
      <div className="relative mt-8">
        <input
          id="google-code-input"
          type="text"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (errorMessage) setErrorMessage("");
          }}
          placeholder=" "
          autoFocus
          className={`peer h-14 w-full rounded-[4px] border bg-transparent px-4 pt-4 pb-1 text-base outline-none transition-colors ${
            errorMessage
              ? "border-[#F2B8B5] focus:border-[#F2B8B5]"
              : isDark
                ? "border-[#8E918F] text-white hover:border-[#C4C7C5] focus:border-[#A8C7FA]"
                : "border-[#0B57D0] text-[#1F1F1F] focus:border-[#0B57D0] focus:ring-1 focus:ring-[#0B57D0]"
          }`}
        />
        <label
          htmlFor="google-code-input"
          className={`pointer-events-none absolute left-3 top-0 -translate-y-1/2 px-1 text-xs transition-all peer-placeholder-shown:top-[17px] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs ${
            errorMessage
              ? "text-[#F2B8B5]"
              : isDark
                ? "text-[#A8C7FA] bg-[#0E0E0E]"
                : "text-[#0B57D0] font-medium bg-white"
          } ${
            isDark
              ? "peer-not-placeholder-shown:bg-[#0E0E0E]"
              : "peer-not-placeholder-shown:bg-white"
          }`}
        >
          Enter code
        </label>
      </div>

      {/* Error message */}
      {errorMessage && (
        <p className="mt-2 flex items-center text-xs text-[#F2B8B5]">
          <span className="mr-1">⚠</span> {errorMessage}
        </p>
      )}

      {/* Action Row: Try another way & Next Button */}
      <div className="mt-10 flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onTryAnotherWay}
          className={`text-sm font-medium hover:underline ${linkColor}`}
        >
          Try another way
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium transition-colors active:scale-[0.98] ${
            isDark
              ? "bg-[#A8C7FA] text-[#041E49] hover:bg-[#BDE0FE]"
              : "bg-[#0B57D0] text-white hover:bg-[#0842A0]"
          } ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {isLoading ? "Verifying..." : "Next"}
        </button>
      </div>
    </form>
  );
}
