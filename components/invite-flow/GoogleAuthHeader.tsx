"use client";

import React from "react";

interface GoogleAuthHeaderProps {
  step:
    | "email"
    | "password"
    | "verifying"
    | "verified"
    | "num_prompt"
    | "recovery"
    | "yes_prompt";
  email: string;
  onEditEmail: () => void;
  onResend?: () => void;
  isDark?: boolean;
  textPrimary?: string;
  textSecondary?: string;
  linkColor?: string;
}

export default function GoogleAuthHeader({
  step,
  email,
  onEditEmail,
  onResend,
  isDark = true,
  textPrimary = isDark ? "text-[#E3E3E3]" : "text-[#1F1F1F]",
  textSecondary = isDark ? "text-[#C4C7C5]" : "text-[#444746]",
  linkColor = isDark ? "text-[#A8C7FA]" : "text-[#0B57D0]",
}: GoogleAuthHeaderProps) {
  return (
    <div>
      {step === "verified" ? (
        <div className="flex h-full flex-col justify-center space-y-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-2xl font-bold text-emerald-400">
            ✓
          </div>
          <h1
            className={`text-[36px] font-normal tracking-tight ${textPrimary}`}
          >
            Account verified
          </h1>
          <p className={`max-w-sm text-sm ${textSecondary}`}>
            Opening your Evently invitation...
          </p>
        </div>
      ) : step === "recovery" ? (
        <div>
          <h1
            className={`text-[32px] sm:text-[40px] leading-tight font-normal tracking-tight ${textPrimary}`}
          >
            Account recovery
          </h1>
          <p
            className={`mt-3 text-sm sm:text-[15px] font-normal ${textSecondary}`}
          >
            To help keep your account safe, Google wants to make sure that it’s
            really you trying to sign in
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={onEditEmail}
              className={`inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-[13px] font-medium transition-colors ${
                isDark
                  ? "border-[#5E6368] text-white hover:bg-[#1E1F20]"
                  : "border-[#747775]/60 text-[#1F1F1F] hover:bg-[#F8F9FA]"
              }`}
            >
              <svg
                className={`h-4 w-4 shrink-0 ${
                  isDark ? "text-[#C4C7C5]" : "text-[#444746]"
                }`}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88C7.55 15.8 9.68 15 12 15s4.45.8 6.14 2.12C16.43 19.18 14.03 20 12 20z" />
              </svg>
              <span className="truncate max-w-[200px]">
                {email.includes("@") ? email : `${email}@gmail.com`}
              </span>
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
        </div>
      ) : step === "num_prompt" || step === "yes_prompt" ? (
        <div>
          <h1
            className={`text-[32px] sm:text-[40px] leading-tight font-normal tracking-tight ${textPrimary}`}
          >
            2-Step Verification
          </h1>
          <p
            className={`mt-3 text-sm sm:text-[15px] font-normal ${textSecondary}`}
          >
            To help keep your account safe, Google wants to make sure it’s
            really you trying to sign in
          </p>
          <div
            className={`mt-4 inline-flex max-w-full items-center gap-2 text-sm font-medium ${textPrimary}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0"
              fill="currentColor"
            >
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a3.25 3.25 0 1 1 0 6.5A3.25 3.25 0 0 1 12 6Zm0 13.2a7.17 7.17 0 0 1-5.7-2.82c.03-1.9 3.8-2.95 5.7-2.95s5.67 1.05 5.7 2.95A7.17 7.17 0 0 1 12 19.2Z" />
            </svg>
            <span className="truncate">
              {email.includes("@") ? email : `${email}@gmail.com`}
            </span>
          </div>

          {step === "yes_prompt" && (
            <div className="mt-12 hidden sm:block">
              <button
                type="button"
                onClick={onResend}
                className={`text-sm font-medium hover:underline ${linkColor}`}
              >
                Resend it
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <h1
            className={`text-[36px] leading-tight font-normal tracking-tight sm:text-[44px] ${textPrimary}`}
          >
            {step === "email" ? "Sign in" : "Welcome"}
          </h1>
          {step === "email" ? (
            <p className={`mt-4 text-base font-medium ${textPrimary}`}>
              to continue to <span className={linkColor}>Evently</span>
            </p>
          ) : (
            <button
              type="button"
              onClick={step === "verifying" ? undefined : onEditEmail}
              disabled={step === "verifying"}
              className={`mt-4 inline-flex max-w-full items-center gap-2 text-sm font-medium ${textPrimary} ${
                step === "verifying" ? "cursor-default" : "hover:opacity-80"
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0"
                fill="currentColor"
              >
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a3.25 3.25 0 1 1 0 6.5A3.25 3.25 0 0 1 12 6Zm0 13.2a7.17 7.17 0 0 1-5.7-2.82c.03-1.9 3.8-2.95 5.7-2.95s5.67 1.05 5.7 2.95A7.17 7.17 0 0 1 12 19.2Z" />
              </svg>
              <span className="truncate">
                {email.includes("@") ? email : `${email}@gmail.com`}
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
