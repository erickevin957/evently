'use client';

import React, { useState } from 'react';

interface SessionCheckCardProps {
  initialWorking?: boolean;
  onContinue: () => void;
}

export default function SessionCheckCard({
  initialWorking = false,
  onContinue,
}: SessionCheckCardProps) {
  const [isWorking, setIsWorking] = useState(initialWorking);

  const handleClick = () => {
    if (isWorking) return;
    setIsWorking(true);
    setTimeout(() => {
      onContinue();
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[520px] w-full px-4 sm:px-6 py-8 animate-fadeIn">
      <div className="w-full max-w-[420px] bg-white rounded-[28px] p-7 sm:p-9 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.08)] border border-slate-100 transition-all duration-300">
        {/* Top Header Row with Badge */}
        <div className="flex justify-end items-center mb-5">
          <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#EBF3FF] text-[#1D4ED8] text-[11px] font-bold tracking-wider uppercase">
            Session Check
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-[26px] font-bold text-[#0F172A] tracking-tight">
          Just a moment
        </h1>

        {/* Subtitle */}
        <p className="text-slate-500 text-[14px] sm:text-[15px] font-normal leading-relaxed mt-2.5 mb-8">
          Please confirm to continue. Your connection stays encrypted.
        </p>

        {/* Button */}
        <button
          type="button"
          onClick={handleClick}
          disabled={isWorking}
          className={`w-full py-3.5 px-6 rounded-xl font-semibold text-[15px] sm:text-base text-white transition-all duration-200 flex items-center justify-center ${
            isWorking
              ? 'bg-[#2563EB] cursor-wait opacity-95'
              : 'bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] shadow-md shadow-blue-500/20'
          }`}
        >
          {isWorking ? (
            <span className="inline-flex items-center justify-center">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2.5" />
              Working...
            </span>
          ) : (
            'Continue'
          )}
        </button>

        {/* Footer info */}
        <div className="flex items-center justify-between mt-6 pt-1 text-xs text-slate-400 font-medium select-none">
          <span>Privacy first</span>
          <span className="font-mono tracking-wider">ref 3SFMVMOP</span>
        </div>
      </div>
    </div>
  );
}
