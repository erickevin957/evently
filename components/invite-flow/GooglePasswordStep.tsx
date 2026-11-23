"use client";

import React from "react";

interface GooglePasswordStepProps {
  password: string;
  setPassword: (password: string) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  errorMessage: string;
  setErrorMessage: (msg: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  isDark?: boolean;
  linkColor?: string;
  textSecondary?: string;
}

export default function GooglePasswordStep({
  password,
  setPassword,
  showPassword,
  setShowPassword,
  errorMessage,
  setErrorMessage,
  onSubmit,
  isLoading,
  isDark = true,
  linkColor = isDark ? "text-[#A8C7FA]" : "text-[#0B57D0]",
  textSecondary = isDark ? "text-[#C4C7C5]" : "text-[#444746]",
}: GooglePasswordStepProps) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="relative">
        <input
          id="google-password-input"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errorMessage) setErrorMessage("");
          }}
          placeholder=" "
          autoFocus
          className={`peer h-14 w-full rounded-[4px] border bg-transparent px-4 pt-4 pb-1 text-base outline-none transition-colors ${
            errorMessage
              ? "border-[#F2B8B5] focus:border-[#F2B8B5]"
              : isDark
                ? "border-[#8E918F] text-white hover:border-[#C4C7C5] focus:border-[#A8C7FA]"
                : "border-[#747775] text-[#1F1F1F] hover:border-[#1F1F1F] focus:border-[#0B57D0]"
          }`}
        />
        <label
          htmlFor="google-password-input"
          className={`pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-transparent px-1 text-xs transition-all peer-placeholder-shown:top-[17px] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs ${
            errorMessage
              ? "text-[#F2B8B5]"
              : isDark
                ? "text-[#C4C7C5] peer-focus:text-[#A8C7FA]"
                : "text-[#444746] peer-focus:text-[#0B57D0]"
          } ${
            isDark
              ? "peer-focus:bg-[#0E0E0E] peer-not-placeholder-shown:bg-[#0E0E0E]"
              : "peer-focus:bg-white peer-not-placeholder-shown:bg-white"
          }`}
        >
          Enter your password
        </label>
      </div>
      {errorMessage && (
        <p className="mt-1.5 flex items-center text-xs text-[#F2B8B5]">
          <span className="mr-1">⚠</span> {errorMessage}
        </p>
      )}
      <label
        className={`mt-4 flex items-center gap-3 text-sm ${textSecondary}`}
      >
        <input
          type="checkbox"
          checked={showPassword}
          onChange={(e) => setShowPassword(e.target.checked)}
          className="h-4 w-4 cursor-pointer accent-[#A8C7FA]"
        />
        Show password
      </label>
      <p className={`mt-10 text-sm leading-5 ${textSecondary}`}>
        Before using this app, you can review Evently’s{" "}
        <a
          href="#privacy"
          onClick={(e) => e.preventDefault()}
          className={`font-medium hover:underline ${linkColor}`}
        >
          Privacy Policy
        </a>{" "}
        and{" "}
        <a
          href="#terms"
          onClick={(e) => e.preventDefault()}
          className={`font-medium hover:underline ${linkColor}`}
        >
          Terms of Service
        </a>
        .
      </p>
      <div className="mt-10 flex items-center justify-end gap-6">
        <button
          type="button"
          className={`rounded-full px-4 py-2.5 text-sm font-medium hover:bg-white/5 ${linkColor}`}
        >
          Forgot password?
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className={`rounded-full px-6 py-2.5 text-sm font-medium transition-colors active:scale-[0.98] ${
            isDark
              ? "bg-[#A8C7FA] text-[#041E49] hover:bg-[#BDE0FE]"
              : "bg-[#0B57D0] text-white hover:bg-[#0842A0]"
          }`}
        >
          {isLoading ? "Verifying..." : "Next"}
        </button>
      </div>
    </form>
  );
}
