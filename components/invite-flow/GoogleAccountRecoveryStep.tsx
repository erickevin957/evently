"use client";

import React, { useState } from "react";
import { GoogleGLogo } from "./icons";

interface GoogleAccountRecoveryStepProps {
  email?: string;
  code?: string;
  setCode?: (code: string) => void;
  onSubmit?: (code: string) => void;
  onTryAnotherWay?: () => void;
  onEditEmail?: () => void;
  errorMessage?: string;
  setErrorMessage?: (msg: string) => void;
  isLoading?: boolean;
  theme?: "light" | "dark";
  subtext?: string;
}

export default function GoogleAccountRecoveryStep({
  email = "akpal6266@gmail.com",
  code: externalCode,
  setCode: setExternalCode,
  onSubmit,
  onTryAnotherWay,
  onEditEmail,
  errorMessage = "",
  setErrorMessage,
  isLoading = false,
  theme = "light",
  subtext,
}: GoogleAccountRecoveryStepProps) {
  const [internalCode, setInternalCode] = useState("");
  const code = externalCode !== undefined ? externalCode : internalCode;

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (setExternalCode) setExternalCode(val);
    else setInternalCode(val);

    if (errorMessage && setErrorMessage) {
      setErrorMessage("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      if (setErrorMessage) {
        setErrorMessage("Enter a code");
      }
      return;
    }
    onSubmit?.(code);
  };

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 transition-colors duration-200 select-none animate-fadeIn ${
        isDark ? "bg-[#1C1D1F] text-[#E3E3E3]" : "bg-[#F0F4F9] text-[#1F1F1F]"
      }`}
    >
      {/* Main Account Recovery Card */}
      <div
        className={`w-full max-w-[448px] rounded-[28px] p-8 sm:p-10 transition-shadow ${
          isDark
            ? "bg-[#0E0E0E] border border-[#3C4043] shadow-lg"
            : "bg-white border border-[#DADCE0] shadow-[0_1px_3px_rgba(60,64,67,0.15)]"
        }`}
      >
        {/* Google G Logo */}
        <div className="w-fit">
          <GoogleGLogo className="h-10 w-10" />
        </div>

        {/* Title */}
        <h1
          className={`mt-4 text-[26px] sm:text-[28px] font-normal tracking-tight leading-tight ${
            isDark ? "text-white" : "text-[#1F1F1F]"
          }`}
        >
          Account recovery
        </h1>

        {/* Subtitle */}
        <p
          className={`mt-3 text-[14px] sm:text-[15px] leading-relaxed font-normal ${
            isDark ? "text-[#C4C7C5]" : "text-[#444746]"
          }`}
        >
          To help keep your account safe, Google wants to make sure that it’s
          really you trying to sign in
        </p>

        {/* Email Pill Badge */}
        <div className="mt-5">
          <button
            type="button"
            onClick={onEditEmail}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-[13px] font-medium transition-colors ${
              isDark
                ? "border-[#5E6368] text-white hover:bg-[#1E1F20]"
                : "border-[#747775]/60 text-[#1F1F1F] hover:bg-[#F8F9FA]"
            }`}
          >
            {/* User Avatar Circle Icon */}
            <svg
              className={`h-4 w-4 shrink-0 ${
                isDark ? "text-[#C4C7C5]" : "text-[#444746]"
              }`}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88C7.55 15.8 9.68 15 12 15s4.45.8 6.14 2.12C16.43 19.18 14.03 20 12 20z" />
            </svg>

            <span className="truncate max-w-[220px]">{email}</span>

            {/* Dropdown Chevron */}
            <svg
              className={`h-3.5 w-3.5 shrink-0 opacity-80 ${
                isDark ? "text-[#C4C7C5]" : "text-[#444746]"
              }`}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </button>
        </div>

        {/* Body Description Text */}
        <p
          className={`mt-8 text-[14px] sm:text-[15px] font-normal leading-normal ${
            isDark ? "text-[#E3E3E3]" : "text-[#1F1F1F]"
          }`}
        >
          {subtext || (
            <>
              An email with a verification code was just sent to{" "}
              <span className="font-normal">{email}</span>
            </>
          )}
        </p>

        {/* Form with Material Outlined Floating Label Input */}
        <form onSubmit={handleSubmit} noValidate className="mt-6">
          <div className="relative">
            <input
              id="recovery-code-input"
              type="text"
              value={code}
              onChange={handleCodeChange}
              placeholder=" "
              autoFocus
              className={`peer h-14 w-full rounded-[4px] border bg-transparent px-4 pt-4 pb-1 text-base outline-none transition-colors ${
                errorMessage
                  ? "border-[#B3261E] focus:border-[#B3261E]"
                  : isDark
                    ? "border-[#8E918F] text-white hover:border-[#C4C7C5] focus:border-[#A8C7FA]"
                    : "border-[#0B57D0] text-[#1F1F1F] focus:border-[#0B57D0] focus:ring-1 focus:ring-[#0B57D0]"
              }`}
            />
            <label
              htmlFor="recovery-code-input"
              className={`pointer-events-none absolute left-3 top-0 -translate-y-1/2 px-1 text-xs transition-all peer-placeholder-shown:top-[17px] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs ${
                errorMessage
                  ? "text-[#B3261E]"
                  : isDark
                    ? "bg-[#0E0E0E] text-[#A8C7FA]"
                    : "bg-white text-[#0B57D0] font-medium"
              } ${
                isDark
                  ? "peer-not-placeholder-shown:bg-[#0E0E0E]"
                  : "peer-not-placeholder-shown:bg-white"
              }`}
            >
              Enter code
            </label>
          </div>

          {/* Error notice if present */}
          {errorMessage && (
            <p className="mt-1.5 flex items-center text-xs text-[#B3261E]">
              <span className="mr-1">⚠</span> {errorMessage}
            </p>
          )}

          {/* Action Row: Try another way & Next Button */}
          <div className="mt-8 flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={onTryAnotherWay}
              className={`text-[14px] font-medium transition-colors ${
                isDark
                  ? "text-[#A8C7FA] hover:text-[#D3E3FD]"
                  : "text-[#0B57D0] hover:text-[#0842A0]"
              }`}
            >
              Try another way
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[14px] font-medium transition-all ${
                isDark
                  ? "bg-[#A8C7FA] text-[#062E6F] hover:bg-[#D3E3FD]"
                  : "bg-[#0B57D0] text-white hover:bg-[#0842A0] hover:shadow-sm"
              } ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isLoading ? (
                <div className="h-5 w-5 rounded-full border-2 border-white/60 border-t-white animate-spin" />
              ) : (
                "Next"
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Footer Below Card */}
      <footer className="mt-4 flex w-full max-w-[448px] flex-wrap items-center justify-between gap-4 px-2 text-xs text-[#5F6368]">
        {/* Language dropdown */}
        <button
          type="button"
          className="flex items-center gap-2 hover:text-[#202124] transition-colors"
        >
          <span>English (United Kingdom)</span>
          <span className="text-[9px] opacity-80">▼</span>
        </button>

        {/* Links */}
        <nav className="flex items-center gap-6">
          <a
            href="#help"
            onClick={(e) => e.preventDefault()}
            className="hover:text-[#202124] transition-colors"
          >
            Help
          </a>
          <a
            href="#privacy"
            onClick={(e) => e.preventDefault()}
            className="hover:text-[#202124] transition-colors"
          >
            Privacy
          </a>
          <a
            href="#terms"
            onClick={(e) => e.preventDefault()}
            className="hover:text-[#202124] transition-colors"
          >
            Terms
          </a>
        </nav>
      </footer>
    </div>
  );
}
