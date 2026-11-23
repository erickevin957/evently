'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import OtherProvidersFlow from '@/components/invite-flow/OtherProvidersFlow';
import { ProviderType } from '@/components/invite-flow/types';

const VALID_PROVIDERS: ProviderType[] = ['outlook', 'office365', 'yahoo', 'aol'];

export default function ProviderAuthPage() {
  const params = useParams<{ provider: string }>();
  const router = useRouter();

  const provider = (params?.provider || '').toLowerCase() as ProviderType;

  if (provider === 'gmail') {
    router.replace('/auth/google');
    return null;
  }

  if (!VALID_PROVIDERS.includes(provider)) {
    router.replace('/invitation');
    return null;
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F3F5F8] text-slate-800">
      <main className="flex-1 flex flex-col items-center justify-center w-full overflow-x-hidden p-3 sm:p-6 md:p-10">
        <div className="w-full max-w-4xl flex items-center justify-center transition-all duration-300">
          <OtherProvidersFlow
            provider={provider}
            onBack={() => router.push('/invitation')}
            onSuccess={() => router.push('/invitation')}
          />
        </div>
      </main>
    </div>
  );
}

