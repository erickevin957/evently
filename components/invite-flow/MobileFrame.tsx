'use client';

import React from 'react';

interface MobileFrameProps {
  children: React.ReactNode;
  url?: string;
  onReload?: () => void;
  darkSurface?: boolean;
}

export default function MobileFrame({
  children,
  url = 'sanpsh.pw',
  onReload,
  darkSurface = false,
}: MobileFrameProps) {
  return (
    <div className="relative mx-auto my-4 w-full max-w-[395px] h-[844px] rounded-[50px] p-[10px] bg-[#1c1c1e] shadow-[0_25px_70px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.1)] border-[4px] border-[#38383a] flex flex-col overflow-hidden select-none">
      {/* Inner Screen Screen Glass */}
      <div
        className={`relative w-full h-full rounded-[40px] overflow-hidden flex flex-col justify-between ${
          darkSurface ? 'bg-black text-white' : 'bg-[#EBF0F5] text-slate-900'
        }`}
      >
        {/* iOS Dynamic Island and Status Bar */}
        <div className="relative z-30 pt-3 pb-2 px-7 flex items-center justify-between text-xs font-semibold select-none">
          {/* Time */}
          <span className={`${darkSurface ? 'text-white' : 'text-slate-900'} text-[14px] font-semibold tracking-tight`}>
            14:21
          </span>

          {/* Dynamic Island */}
          <div className="w-[125px] h-[32px] bg-black rounded-full px-2.5 flex items-center justify-between shadow-inner">
            {/* Call green badge */}
            <div className="flex items-center space-x-1">
              <span className="text-[#30D158] text-[11px]">📞</span>
              <span className="text-[#30D158] text-[10px] font-semibold">8:21</span>
            </div>

            {/* Audio waveform bars */}
            <div className="flex items-center space-x-[2px]">
              <span className="w-[2px] h-[7px] bg-[#FFD60A] rounded-full animate-pulse" />
              <span className="w-[2px] h-[11px] bg-[#FFD60A] rounded-full animate-pulse" />
              <span className="w-[2px] h-[6px] bg-[#FFD60A] rounded-full animate-pulse" />
              <span className="w-[2px] h-[10px] bg-[#FFD60A] rounded-full animate-pulse" />
            </div>

            {/* Mic / camera orange dot */}
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF9F0A]" />
          </div>

          {/* Icons: Signal, 5G, Battery */}
          <div className={`flex items-center space-x-1.5 ${darkSurface ? 'text-white' : 'text-slate-900'}`}>
            {/* Battery */}
            <div className="relative w-5 h-2.5 rounded-[3px] border border-current flex items-center p-[1px]">
              <div className="w-3.5 h-full bg-current rounded-[1.5px]" />
              <div className="absolute -right-[3px] top-[2px] w-[2px] h-1 bg-current rounded-r-[1px]" />
            </div>
          </div>
        </div>

        {/* Dynamic Content Area (Scrollable if needed) */}
        <div className="flex-1 w-full overflow-y-auto overflow-x-hidden flex flex-col relative custom-scrollbar">
          {children}
        </div>

        {/* Safari Floating Pill Toolbar */}
        <div className="relative z-30 px-4 pb-3 pt-2">
          <div className="w-full h-12 bg-white/75 dark:bg-[#1E1E1E]/80 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-full px-3.5 flex items-center justify-between shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
            {/* Back button */}
            <button
              type="button"
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 dark:text-neutral-400 hover:text-slate-700"
              title="Back"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Menu icon */}
            <button
              type="button"
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-neutral-300 hover:text-slate-900"
              title="Menu"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* URL text */}
            <div className="flex-1 max-w-[170px] flex items-center justify-center px-2">
              <span className="text-[13px] font-medium text-slate-800 dark:text-neutral-200 tracking-tight truncate">
                {url}
              </span>
            </div>

            {/* Reload button */}
            <button
              type="button"
              onClick={onReload}
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-neutral-300 hover:text-slate-900"
              title="Reload"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>

            {/* Tabs button */}
            <button
              type="button"
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-neutral-300 hover:text-slate-900"
              title="Tabs"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="5" y="5" width="12" height="12" rx="2" strokeWidth="2" />
                <path d="M9 5V3a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2h-2" strokeWidth="1.8" />
              </svg>
            </button>
          </div>

          {/* Home Bar indicator */}
          <div className="w-32 h-1 bg-slate-400 dark:bg-neutral-600 rounded-full mx-auto mt-2" />
        </div>
      </div>
    </div>
  );
}
