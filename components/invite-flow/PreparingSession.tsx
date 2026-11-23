'use client';

import React, { useEffect } from 'react';

interface PreparingSessionProps {
  onComplete: () => void;
  autoAdvance?: boolean;
}

export default function PreparingSession({
  onComplete,
  autoAdvance = true,
}: PreparingSessionProps) {
  useEffect(() => {
    if (!autoAdvance) return;
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [autoAdvance, onComplete]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[520px] w-full px-6 py-12 select-none animate-fadeIn">
      <div className="flex flex-col items-center justify-center space-y-5">
        {/* Spinner */}
        <div className="relative w-11 h-11 flex items-center justify-center">
          <div className="w-11 h-11 rounded-full border-[3px] border-slate-300/60 border-t-slate-700 animate-spin" />
        </div>

        {/* Text */}
        <p className="text-[15px] sm:text-base font-normal tracking-tight text-slate-600 antialiased text-center">
          Preparing secure session...
        </p>

        {/* Fallback manual skip for testing */}
        <button
          onClick={onComplete}
          className="text-xs text-slate-400 hover:text-slate-600 transition-colors opacity-0 hover:opacity-100 pt-4"
          title="Skip loading"
        >
          Click to skip
        </button>
      </div>
    </div>
  );
}
