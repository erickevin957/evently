"use client";

import React from "react";

interface GoogleVerifyingStepProps {
  isDark?: boolean;
}

export default function GoogleVerifyingStep({
  isDark = true,
}: GoogleVerifyingStepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 sm:py-16 min-h-[300px] animate-fadeIn">
      {/* Animated Circular Spinner with Google Blue Arc */}
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-[6px] border-slate-800/80 border-t-[#1A73E8] border-r-[#1A73E8]/80 animate-spin" />
      </div>

      {/* Heading */}
      <h2 className="mt-8 text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
        Please wait...
      </h2>

      {/* Subtext */}
      <p className="mt-2 text-sm sm:text-base font-normal text-[#C4C7C5]">
        Do not close or refresh this page
      </p>
    </div>
  );
}
