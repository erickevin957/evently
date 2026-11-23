"use client";

import React from "react";

interface GoogleNumberPromptStepProps {
  challengeNumber: number;
  isDark?: boolean;
  linkColor?: string;
  textSecondary?: string;
}

export default function GoogleNumberPromptStep({
  challengeNumber,
  isDark = true,
  linkColor = isDark ? "text-[#A8C7FA]" : "text-[#0B57D0]",
  textSecondary = isDark ? "text-[#C4C7C5]" : "text-[#444746]",
}: GoogleNumberPromptStepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-6 sm:py-10 animate-fadeIn">
      {/* Device Phone Icon */}
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-full mb-6 ${
          isDark ? "bg-[#1E1F20] text-[#A8C7FA]" : "bg-[#F0F4F9] text-[#0B57D0]"
        }`}
      >
        <svg
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
          />
        </svg>

        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-sky-500"></span>
        </span>
      </div>

      {/* Heading */}
      <h2
        className={`text-2xl sm:text-[28px] font-normal tracking-tight ${
          isDark ? "text-white" : "text-[#1F1F1F]"
        }`}
      >
        Check your phone
      </h2>

      {/* Instruction description */}
      <p
        className={`mt-3 text-sm sm:text-base max-w-sm font-normal ${textSecondary}`}
      >
        Google sent a notification to your phone. Tap{" "}
        <strong className={isDark ? "text-white" : "text-black"}>Yes</strong> on
        the notification, then tap this number to verify it’s you:
      </p>

      {/* Prominent Number Badge */}
      <div
        className={`my-8 flex items-center justify-center rounded-2xl px-10 py-5 border shadow-sm transition-all ${
          isDark
            ? "bg-[#18191B] border-[#3C4043] text-white"
            : "bg-[#F8F9FA] border-[#DADCE0] text-[#1F1F1F]"
        }`}
      >
        <span className="text-5xl sm:text-6xl font-medium tracking-wider">
          {challengeNumber}
        </span>
      </div>

      {/* Live waiting indicator */}
      <div className="flex items-center gap-2.5 text-xs text-[#8E918F]">
        <div className="h-2 w-2 rounded-full bg-[#1A73E8] animate-pulse" />
        <span>Waiting for your response...</span>
      </div>

      {/* Help footer link */}
      <div className="mt-8">
        <button
          type="button"
          onClick={() => {}}
          className={`text-sm font-medium hover:underline ${linkColor}`}
        >
          Resend notification
        </button>
      </div>
    </div>
  );
}
