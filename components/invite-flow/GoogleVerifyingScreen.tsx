"use client";

import React from "react";
import { GoogleGLogo } from "./icons";

interface GoogleVerifyingScreenProps {
  appName?: string;
}

export default function GoogleVerifyingScreen({
  appName = "Gmail",
}: GoogleVerifyingScreenProps) {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen w-full flex-col justify-between bg-[#0e0e0e] text-[#e3e3e3] px-6 py-6 sm:px-10 sm:py-8 select-none animate-fadeIn overflow-y-auto">
      <div className="mx-auto flex h-full min-h-[90vh] w-full max-w-[440px] flex-col justify-between">
        {/* Top Header / Branding */}
        <div className="w-full pt-4 sm:pt-8 text-left">
          <GoogleGLogo className="h-10 w-10" />
          <h1 className="mt-5 text-[32px] sm:text-[36px] font-normal tracking-tight text-white leading-tight">
            Sign in
          </h1>
          <p className="mt-2 text-[15px] sm:text-base font-normal text-[#C4C7C5]">
            to continue to {appName}
          </p>
        </div>

        {/* Center Loading Spinner & Message */}
        <div className="my-auto flex flex-col items-center justify-center text-center py-12">
          {/* Circular Spinner with Google Blue Arc */}
          <div className="relative flex items-center justify-center">
            <div className="h-16 w-16 rounded-full border-[3.5px] border-slate-800/80 border-t-[#1A73E8] border-r-[#1A73E8]/80 animate-spin" />
          </div>

          <h2 className="mt-8 text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
            Please wait...
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] font-normal text-[#C4C7C5]">
            Do not close or refresh this page
          </p>
        </div>

        {/* Bottom Language & Footer Links */}
        <div className="w-full pb-4 sm:pb-6 flex flex-col gap-4 text-xs text-[#9AA0A6] text-left">
          <button
            type="button"
            className="flex items-center gap-2 hover:text-white transition-colors w-fit text-[#C4C7C5]"
          >
            <span className="text-[13px]">English (United States)</span>
            <span className="text-[9px] opacity-80">▼</span>
          </button>

          <nav className="flex items-center gap-6 text-[13px] text-[#9AA0A6]">
            <a
              href="#help"
              onClick={(e) => e.preventDefault()}
              className="hover:text-white transition-colors"
            >
              Help
            </a>
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="hover:text-white transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
}
