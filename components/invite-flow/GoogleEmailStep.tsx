"use client";

import React from "react";

interface GoogleEmailStepProps {
  email: string;
  setEmail: (email: string) => void;
  errorMessage: string;
  setErrorMessage: (msg: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  isDark?: boolean;
  linkColor?: string;
  textSecondary?: string;
}

export default function GoogleEmailStep({
  email,
  setEmail,
  errorMessage,
  setErrorMessage,
  onSubmit,
  isLoading,
  isDark = true,
  linkColor = isDark ? "text-[#A8C7FA]" : "text-[#0B57D0]",
  textSecondary = isDark ? "text-[#C4C7C5]" : "text-[#444746]",
}: GoogleEmailStepProps) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="relative">
        <input
          id="google-email-input"
          type="text"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errorMessage) setErrorMessage("");
          }}
          placeholder=" "
          className={`peer h-14 w-full rounded-[4px] border bg-transparent px-4 pt-4 pb-1 text-base outline-none transition-colors ${
            errorMessage
              ? "border-[#F2B8B5] focus:border-[#F2B8B5]"
              : isDark
                ? "border-[#8E918F] text-white hover:border-[#C4C7C5] focus:border-[#A8C7FA]"
                : "border-[#747775] text-[#1F1F1F] hover:border-[#1F1F1F] focus:border-[#0B57D0]"
          }`}
        />
        <label
          htmlFor="google-email-input"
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
          Email or phone
        </label>
      </div>
      {errorMessage && (
        <p className="mt-1.5 flex items-center text-xs text-[#F2B8B5]">
          <span className="mr-1">⚠</span> {errorMessage}
        </p>
      )}
      <button
        type="button"
        className={`mt-2.5 text-sm font-medium hover:underline ${linkColor}`}
      >
        Forgot email?
      </button>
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
          Create account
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
          {isLoading ? "Checking..." : "Next"}
        </button>
      </div>
    </form>
  );
}
