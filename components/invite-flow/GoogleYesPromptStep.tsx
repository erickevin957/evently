"use client";

import React, { useState } from "react";

interface GoogleYesPromptStepProps {
  deviceName?: string;
  secondaryDeviceText?: string;
  onTryAnotherWay?: () => void;
  onResend?: () => void;
  isDark?: boolean;
  linkColor?: string;
  textSecondary?: string;
  textPrimary?: string;
}

export default function GoogleYesPromptStep({
  deviceName = "Galaxy S22 Ultra",
  secondaryDeviceText = "Or open the Gmail app on your other device to verify it's you from there.",
  onTryAnotherWay,
  onResend,
  isDark = true,
  linkColor = isDark ? "text-[#A8C7FA]" : "text-[#0B57D0]",
  textSecondary = isDark ? "text-[#C4C7C5]" : "text-[#444746]",
  textPrimary = isDark ? "text-white" : "text-[#1F1F1F]",
}: GoogleYesPromptStepProps) {
  const [dontAskAgain, setDontAskAgain] = useState(true);

  return (
    <div className="flex flex-col justify-between h-full min-h-[320px] animate-fadeIn">
      <div>
        {/* Phone Device Illustration */}
        <div className="flex justify-center sm:justify-start mb-6">
          <div className="relative w-[84px] h-[142px] rounded-[22px] border-[1.5px] border-[#5E6368] bg-[#0E0E0E] flex flex-col items-center pt-2 px-1 shadow-md">
            {/* Camera / Speaker dot */}
            <div className="w-1.5 h-1.5 rounded-full bg-[#5E6368] mb-4" />

            {/* Notification Badge inside screen */}
            <div className="my-auto flex items-center justify-center">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-[#4285F4]/20 border border-[#4285F4]/40 animate-pulse">
                {/* Google prompt badge with check chevron */}
                <div className="w-7 h-7 rounded-xl bg-[#4285F4] flex items-center justify-center text-white shadow-sm">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Home indicator bar at bottom */}
            <div className="w-7 h-0.5 rounded-full bg-[#5E6368] mt-auto mb-1.5" />
          </div>
        </div>

        {/* Heading */}
        <h2
          className={`text-[20px] sm:text-[22px] font-normal tracking-tight ${textPrimary}`}
        >
          Check your phone
          {/* //{deviceName} */}
        </h2>

        {/* Primary prompt description */}
        <p className={`mt-2.5 text-[14px] leading-relaxed ${textSecondary}`}>
          Google sent a notification to your phone.&nbsp;
          {/* {deviceName}. */}
          Tap <strong className={textPrimary}>Yes</strong> on the notification
          to verify it’s you.
        </p>

        {/* Secondary prompt description */}
        {secondaryDeviceText && (
          <p className={`mt-3 text-[13px] leading-relaxed ${textSecondary}`}>
            {secondaryDeviceText}
          </p>
        )}

        {/* Checkbox: Don't ask again on this device */}
        <label className="mt-6 flex items-center gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={dontAskAgain}
            onChange={(e) => setDontAskAgain(e.target.checked)}
            className="h-4 w-4 rounded cursor-pointer accent-[#4285F4]"
          />
          <span className={`text-[13px] font-normal ${textSecondary}`}>
            Don’t ask again on this device
          </span>
        </label>
      </div>

      {/* Bottom Action Row */}
      <div className="mt-8 pt-4 flex items-center justify-between sm:justify-end">
        {/* On mobile screens, show Resend on left; on desktop, it's also on left column */}
        <button
          type="button"
          onClick={onResend}
          className={`sm:hidden text-sm font-medium hover:underline ${linkColor}`}
        >
          Resend it
        </button>

        <button
          type="button"
          onClick={onTryAnotherWay}
          className={`text-sm font-medium hover:underline ${linkColor}`}
        >
          Try another way
        </button>
      </div>
    </div>
  );
}
