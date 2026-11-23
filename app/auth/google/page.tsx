'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import GoogleAuthFlow from '@/components/invite-flow/GoogleAuthFlow';

export default function GoogleAuthPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen w-full flex flex-col bg-black text-[#E3E3E3]">
      <main className="flex-1 flex flex-col items-center justify-center w-full overflow-x-hidden p-0">
        <div className="w-full min-h-screen flex items-center justify-center transition-all duration-300">
          <GoogleAuthFlow
            theme="dark"
            onSuccess={() => router.push("/invitation")}
          />
        </div>
      </main>
    </div>
  );
}

