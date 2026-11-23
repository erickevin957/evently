'use client';

import React, { useState } from 'react';
import { ProviderType } from './types';
import { OutlookLogo, Office365Logo, YahooLogo, AolLogo } from './icons';

interface OtherProvidersFlowProps {
  provider: ProviderType;
  onBack: () => void;
  onSuccess: () => void;
}

export default function OtherProvidersFlow({
  provider,
  onBack,
  onSuccess,
}: OtherProvidersFlowProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<'email' | 'password' | 'done'>('email');
  const [loading, setLoading] = useState(false);

  const providerConfig = {
    outlook: {
      name: 'Microsoft Outlook',
      logo: <OutlookLogo className="w-9 h-9" />,
      primaryColor: '#0078D4',
      bgClass: 'bg-white',
    },
    office365: {
      name: 'Microsoft 365',
      logo: <Office365Logo className="w-9 h-9" />,
      primaryColor: '#EB3C00',
      bgClass: 'bg-white',
    },
    yahoo: {
      name: 'Yahoo! Mail',
      logo: <YahooLogo className="w-10 h-10" />,
      primaryColor: '#6001D2',
      bgClass: 'bg-white',
    },
    aol: {
      name: 'AOL Mail',
      logo: <AolLogo className="w-10 h-10" />,
      primaryColor: '#111111',
      bgClass: 'bg-white',
    },
    gmail: {
      name: 'Google',
      logo: null,
      primaryColor: '#EA4335',
      bgClass: 'bg-white',
    },
  }[provider];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('password');
    }, 600);
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('done');
      setTimeout(onSuccess, 1000);
    }, 800);
  };

  return (
    <div className="min-h-[540px] w-full flex flex-col justify-between p-6 sm:p-9 bg-white text-slate-800 animate-fadeIn">
      <div className="w-full max-w-[400px] mx-auto flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              {providerConfig.logo}
              <span className="font-semibold text-lg text-slate-900">
                {providerConfig.name}
              </span>
            </div>
            <button
              onClick={onBack}
              className="text-xs text-slate-500 hover:text-slate-800"
            >
              ← Back
            </button>
          </div>

          {step === 'email' && (
            <form onSubmit={handleNext} className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">Sign in</h2>
              <p className="text-sm text-slate-500">
                to access your secure Evently invitation
              </p>

              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email, phone, or Skype"
                  required
                  className="w-full h-11 px-3 border border-slate-300 rounded text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{ backgroundColor: providerConfig.primaryColor }}
                className="w-full py-2.5 rounded font-semibold text-white text-sm hover:opacity-95 transition-opacity"
              >
                {loading ? 'Please wait...' : 'Next'}
              </button>
            </form>
          )}

          {step === 'password' && (
            <form onSubmit={handleFinish} className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">Enter password</h2>
              <p className="text-xs text-slate-500">{email}</p>

              <div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  autoFocus
                  className="w-full h-11 px-3 border border-slate-300 rounded text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{ backgroundColor: providerConfig.primaryColor }}
                className="w-full py-2.5 rounded font-semibold text-white text-sm hover:opacity-95 transition-opacity"
              >
                {loading ? 'Verifying...' : 'Sign in'}
              </button>
            </form>
          )}

          {step === 'done' && (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold mb-3">
                ✓
              </div>
              <h3 className="text-lg font-bold">Successfully Verified</h3>
              <p className="text-xs text-slate-500 mt-1">
                Redirecting to invitation...
              </p>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-slate-100 text-xs text-slate-400 flex justify-between">
          <span>Terms of use</span>
          <span>Privacy & cookies</span>
        </div>
      </div>
    </div>
  );
}
