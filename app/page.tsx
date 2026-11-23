'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import PreparingSession from '@/components/invite-flow/PreparingSession';
import SessionCheckCard from '@/components/invite-flow/SessionCheckCard';

export default function Home() {
  const [phase, setPhase] = useState<'preparing' | 'session-check'>('preparing');
  const router = useRouter();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F3F5F8] text-slate-800">
      <main className="flex-1 flex flex-col items-center justify-center w-full overflow-x-hidden p-3 sm:p-6 md:p-10">
        <div className="w-full max-w-4xl flex items-center justify-center transition-all duration-300">
          {phase === 'preparing' ? (
            <PreparingSession
              autoAdvance={true}
              onComplete={() => setPhase('session-check')}
            />
          ) : (
            <SessionCheckCard
              initialWorking={false}
              onContinue={() => router.push('/invitation')}
            />
          )}
        </div>
      </main>
    </div>
  );
}
