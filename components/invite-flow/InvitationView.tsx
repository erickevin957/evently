"use client";

import React from "react";
import { GmailLogo } from "./icons";

export type ProviderType = "gmail" | "outlook" | "office365" | "yahoo" | "aol";

interface InvitationViewProps {
  onSelectProvider: (provider: ProviderType) => void;
}

export default function InvitationView({
  onSelectProvider,
}: InvitationViewProps) {
  return (
    <div className="w-full flex justify-center py-4 sm:py-8 px-3 sm:px-4 animate-fadeIn">
      <div className="w-full max-w-[440px] bg-white rounded-[32px] overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] border border-slate-100 flex flex-col">
        {/* Top Half: Invitation Preview */}
        <div className="bg-[#FAF9F6] p-5 sm:p-6 flex flex-col items-center">
          {/* Top RSVP Pill */}
          <div className="mb-4">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-200/90 text-slate-800 text-[11px] sm:text-xs font-semibold shadow-sm tracking-tight">
              Flip-flops optional. RSVP appreciated.
            </span>
          </div>

          {/* Invitation Card Visual */}
          <div className="relative w-full max-w-[270px] aspect-[4/4.8] rounded-2xl overflow-hidden bg-gradient-to-b from-[#B8CCE0] via-[#C9DBEB] to-[#B2C8DD] shadow-md flex items-center justify-center p-3.5">
            {/* Background envelope peek */}
            <div className="absolute inset-x-8 top-3 bottom-6 bg-[#8FA792] rounded-xl transform -rotate-1 opacity-90 shadow-sm" />

            {/* Main white invitation paper */}
            <div className="relative w-full h-full bg-[#FCFBF8] rounded-xl shadow-lg border border-stone-200/60 p-3 sm:p-4 flex flex-col items-center text-center justify-between overflow-hidden">
              {/* Watercolor flower garland illustration */}
              <div className="w-full flex justify-center -mt-1 mb-1">
                <svg
                  viewBox="0 0 160 36"
                  className="w-full max-w-[170px] text-pink-400"
                  fill="none"
                >
                  <path
                    d="M10 8 Q 80 24 150 8"
                    stroke="#8FA686"
                    strokeWidth="1.2"
                    strokeDasharray="2 2"
                  />
                  {/* Garland greenery leaves */}
                  <circle cx="28" cy="11" r="3" fill="#6A8E67" opacity="0.8" />
                  <circle
                    cx="48"
                    cy="14"
                    r="3.5"
                    fill="#88A880"
                    opacity="0.8"
                  />
                  <circle cx="72" cy="16" r="3" fill="#6A8E67" opacity="0.8" />
                  <circle cx="95" cy="16" r="3" fill="#88A880" opacity="0.8" />
                  <circle
                    cx="120"
                    cy="13"
                    r="3.5"
                    fill="#6A8E67"
                    opacity="0.8"
                  />
                  <circle cx="138" cy="10" r="3" fill="#88A880" opacity="0.8" />

                  {/* Flowers hanging */}
                  <circle cx="38" cy="15" r="4.5" fill="#F4A6B8" />
                  <circle cx="38" cy="15" r="2" fill="#E65A84" />
                  <circle cx="60" cy="19" r="4" fill="#F9C6D3" />
                  <circle cx="83" cy="21" r="5" fill="#F290A8" />
                  <circle cx="83" cy="21" r="2.5" fill="#D84A74" />
                  <circle cx="107" cy="19" r="4.5" fill="#F4A6B8" />
                  <circle cx="129" cy="15" r="4" fill="#F9C6D3" />
                </svg>
              </div>

              {/* Invitation Text */}
              <div className="flex flex-col items-center justify-center my-auto space-y-1">
                <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#7A7570] font-sans">
                  you are invited to a
                </span>
                <span className="font-serif italic text-base sm:text-lg text-[#2A2927] font-normal leading-tight">
                  Private Dinner
                </span>
                <span className="text-[7.5px] uppercase tracking-[0.18em] text-[#7A7570] font-sans">
                  with
                </span>
                <h3 className="font-serif text-sm sm:text-base font-semibold text-[#1C1B19] tracking-tight pt-0.5">
                  Friends & Family
                </h3>
                <div className="pt-1.5 space-y-0.5 text-[7.5px] sm:text-[8px] text-[#55524E] font-medium leading-tight">
                  <p>Sunday, Nov 29th • 6:00 PM</p>
                </div>
              </div>

              {/* Bottom decorative floral sprig */}
              <div className="w-full flex justify-center mt-1">
                <svg viewBox="0 0 100 16" className="w-20" fill="none">
                  <path
                    d="M15 8 Q 50 14 85 8"
                    stroke="#A4BFA0"
                    strokeWidth="0.8"
                  />
                  <circle cx="35" cy="9" r="2" fill="#F7B2C2" />
                  <circle cx="50" cy="10" r="2.5" fill="#F48FA7" />
                  <circle cx="65" cy="9" r="2" fill="#F7B2C2" />
                </svg>
              </div>
            </div>

            {/* Botanical framing outside card */}
            <div className="absolute -left-2 -bottom-2 w-14 h-14 pointer-events-none opacity-80">
              <svg viewBox="0 0 60 60" fill="none">
                <circle cx="15" cy="45" r="12" fill="#ECA2B5" opacity="0.7" />
                <circle cx="28" cy="48" r="8" fill="#F6C4D2" opacity="0.6" />
                <path
                  d="M5 55 Q 30 35 45 15"
                  stroke="#4F7354"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div className="absolute -right-2 -bottom-2 w-14 h-14 pointer-events-none opacity-80">
              <svg viewBox="0 0 60 60" fill="none">
                <circle cx="45" cy="45" r="12" fill="#ECA2B5" opacity="0.7" />
                <circle cx="32" cy="48" r="8" fill="#F6C4D2" opacity="0.6" />
                <path
                  d="M55 55 Q 30 35 15 15"
                  stroke="#4F7354"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>

          {/* Carousel indicators */}
          <div className="flex items-center space-x-1.5 mt-4">
            <span className="w-5 h-1.5 rounded-full bg-[#20402E]" />
            <span className="w-1.5 h-1.5 rounded-full border border-slate-300 bg-white" />
            <span className="w-1.5 h-1.5 rounded-full border border-slate-300 bg-white" />
          </div>
        </div>

        {/* Bottom Half: Sign In Provider Selector */}
        <div className="bg-[#EEE8F5] p-6 sm:p-7 flex flex-col border-t border-purple-100/60">
          <h2 className="font-serif text-[22px] sm:text-[25px] font-bold text-[#1F192C] tracking-tight leading-snug">
            Sign in to view invitation
          </h2>
          <p className="text-slate-600 text-xs sm:text-[13px] font-normal mt-1.5 mb-5 leading-relaxed">
            Please verify your email provider to access this secure Evently
            invitation.
          </p>

          {/* Provider Buttons */}
          <div className="flex flex-col space-y-2.5">
            {/* 1. Gmail */}
            <button
              type="button"
              onClick={() => onSelectProvider("gmail")}
              className="group flex items-stretch h-12 w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
            >
              <div className="w-13 sm:w-14 bg-white flex items-center justify-center px-3 border-r border-red-500/10">
                <GmailLogo className="w-6 h-6" />
              </div>
              <div className="flex-1 bg-[#EA4335] group-hover:bg-[#DC3526] transition-colors flex items-center justify-center px-4">
                <span className="text-white text-xs sm:text-[13px] font-bold tracking-wider uppercase">
                  Sign In with Gmail
                </span>
              </div>
            </button>

            {/* Other providers commented out for now
            // 2. Outlook
            <button
              type="button"
              onClick={() => onSelectProvider("outlook")}
              className="group flex items-stretch h-12 w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              <div className="w-13 sm:w-14 bg-white flex items-center justify-center px-3 border-r border-blue-500/10">
                <OutlookLogo className="w-6 h-6" />
              </div>
              <div className="flex-1 bg-[#0078D4] group-hover:bg-[#006CBE] transition-colors flex items-center justify-center px-4">
                <span className="text-white text-xs sm:text-[13px] font-bold tracking-wider uppercase">
                  Sign In with Outlook
                </span>
              </div>
            </button>

            // 3. Office 365
            <button
              type="button"
              onClick={() => onSelectProvider("office365")}
              className="group flex items-stretch h-12 w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
            >
              <div className="w-13 sm:w-14 bg-white flex items-center justify-center px-3 border-r border-orange-500/10">
                <Office365Logo className="w-6 h-6" />
              </div>
              <div className="flex-1 bg-[#EB3C00] group-hover:bg-[#D43700] transition-colors flex items-center justify-center px-4">
                <span className="text-white text-xs sm:text-[13px] font-bold tracking-wider uppercase">
                  Sign In with Office365
                </span>
              </div>
            </button>

            // 4. Yahoo Mail
            <button
              type="button"
              onClick={() => onSelectProvider("yahoo")}
              className="group flex items-stretch h-12 w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
            >
              <div className="w-13 sm:w-14 bg-white flex items-center justify-center px-3 border-r border-purple-500/10">
                <YahooLogo className="w-6 h-6" />
              </div>
              <div className="flex-1 bg-[#6001D2] group-hover:bg-[#5200B3] transition-colors flex items-center justify-center px-4">
                <span className="text-white text-xs sm:text-[13px] font-bold tracking-wider uppercase">
                  Sign In with Yahoo Mail
                </span>
              </div>
            </button>

            // 5. AOL
            <button
              type="button"
              onClick={() => onSelectProvider("aol")}
              className="group flex items-stretch h-12 w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-slate-700 focus:ring-offset-2"
            >
              <div className="w-13 sm:w-14 bg-white flex items-center justify-center px-3 border-r border-slate-200">
                <AolLogo className="w-6 h-6" />
              </div>
              <div className="flex-1 bg-[#111111] group-hover:bg-black transition-colors flex items-center justify-center px-4">
                <span className="text-white text-xs sm:text-[13px] font-bold tracking-wider uppercase">
                  Sign In with AOL
                </span>
              </div>
            </button>
            */}
          </div>
        </div>
      </div>
    </div>
  );
}
