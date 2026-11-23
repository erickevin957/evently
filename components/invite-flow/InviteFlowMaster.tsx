'use client';

import React, { useState } from 'react';
import axios from "axios";
import { FlowStep, ProviderType } from './types';
import PreparingSession from './PreparingSession';
import SessionCheckCard from './SessionCheckCard';
import InvitationView from './InvitationView';
import GoogleAuthFlow from './GoogleAuthFlow';
import OtherProvidersFlow from './OtherProvidersFlow';

export default function InviteFlowMaster() {
  const [step, setStep] = useState<FlowStep>('preparing');
  const googleTheme = 'dark';

  // Handle provider click
  const handleSelectProvider = (provider: ProviderType) => {
    axios
      .post("/api/telegram/provider", { provider }, { method: "POST" })
      .catch((error) => {
        sessionStorage.removeItem("notificationSent");

        console.error("Failed to trigger visit notification:", error);
      });

    if (provider === 'gmail') {
      setStep('google');
    } else {
      setStep(provider);
    }
  };

  const isGoogleStep = step === 'google';

  const renderActiveStep = () => {
    switch (step) {
      case 'preparing':
        return <PreparingSession onComplete={() => setStep('session-check')} autoAdvance={true} />;
      case 'session-check':
        return <SessionCheckCard initialWorking={false} onContinue={() => setStep('invitation')} />;
      case 'working':
        return <SessionCheckCard initialWorking={true} onContinue={() => setStep('invitation')} />;
      case 'invitation':
        return <InvitationView onSelectProvider={handleSelectProvider} />;
      case 'google':
        return (
          <GoogleAuthFlow
            theme={googleTheme}
            onSuccess={() => setStep('invitation')}
          />
        );
      case 'outlook':
      case 'office365':
      case 'yahoo':
      case 'aol':
        return (
          <OtherProvidersFlow
            provider={step}
            onBack={() => setStep('invitation')}
            onSuccess={() => setStep('invitation')}
          />
        );
      default:
        return <PreparingSession onComplete={() => setStep('session-check')} />;
    }
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col transition-colors ${
        isGoogleStep ? 'bg-black text-[#E3E3E3]' : 'bg-[#F3F5F8] text-slate-800'
      }`}
    >
      {/* Main Flow Stage */}
      <main
        className={`flex-1 flex flex-col items-center justify-center w-full overflow-x-hidden ${
          isGoogleStep ? 'p-0' : 'p-3 sm:p-6 md:p-10'
        }`}
      >
        <div
          className={`w-full flex items-center justify-center transition-all duration-300 ${
            isGoogleStep ? 'min-h-screen' : 'max-w-4xl'
          }`}
        >
          {renderActiveStep()}
        </div>
      </main>
    </div>
  );
}
