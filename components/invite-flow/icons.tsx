import React from 'react';

export function GoogleGLogo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function GmailLogo({ className = 'w-6 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="52 42 88 66" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="#4285F4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34A853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#FBBC04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#EA4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#C5221F" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
  );
}

export function OutlookLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 8h12a2 2 0 012 2v28a2 2 0 01-2 2H28V8z" fill="#0072C6" />
      <path d="M28 15h14v18H28V15z" fill="#0078D4" />
      <path d="M28 20l7 4-7 4V20z" fill="#50E6FF" opacity="0.3" />
      <rect x="6" y="10" width="22" height="28" rx="3" fill="#005A9E" />
      <rect x="6" y="12" width="22" height="24" rx="3" fill="#0078D4" />
      <path
        d="M17 17c-4.418 0-8 3.134-8 7s3.582 7 8 7 8-3.134 8-7-3.582-7-8-7zm0 10.5c-2.209 0-4-1.567-4-3.5s1.791-3.5 4-3.5 4 1.567 4 3.5-1.791 3.5-4 3.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function Office365Logo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="o365-g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EA3E23" />
          <stop offset="100%" stopColor="#D83B01" />
        </linearGradient>
        <linearGradient id="o365-g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#EB3C00" />
        </linearGradient>
      </defs>
      <path
        d="M24 4L7 13.5v21L24 44l17-9.5v-21L24 4z"
        fill="url(#o365-g1)"
      />
      <path
        d="M24 10l12 6.8v14.4L24 38l-12-6.8V16.8L24 10z"
        fill="#FFFFFF"
        opacity="0.25"
      />
      <path
        d="M24 14l8 4.5v9L24 32l-8-4.5v-9L24 14z"
        fill="url(#o365-g2)"
      />
      <path
        d="M24 19l4 2.2v4.6L24 28l-4-2.2v-4.6L24 19z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function YahooLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text
        x="6"
        y="42"
        fill="#6001D2"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="34"
        letterSpacing="-1.5"
      >
        Y!
      </text>
    </svg>
  );
}

export function AolLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text
        x="4"
        y="41"
        fill="#000000"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="30"
        letterSpacing="-0.5"
      >
        Aol.
      </text>
    </svg>
  );
}
