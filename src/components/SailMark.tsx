import React from 'react';

export function SailMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shipcraftSailMain" x1="16" y1="3" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAD199" />
          <stop offset="55%" stopColor="#F0A24C" />
          <stop offset="100%" stopColor="#9A5B22" />
        </linearGradient>
        <linearGradient id="shipcraftSailFront" x1="6" y1="10" x2="17" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0A24C" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#693C16" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d="M15.5 3.2C15.5 3.2 24.8 11.2 26 22.8C22.4 21.6 18.8 21.3 15.5 21.7V3.2Z"
        fill="url(#shipcraftSailMain)"
      />
      <path
        d="M13.6 8.8C9.8 13.4 7.2 18.2 6.4 22.5C9.1 21.7 11.5 21.4 13.6 21.5V8.8Z"
        fill="url(#shipcraftSailFront)"
      />
      <path
        d="M5 24.5C11.4 26.8 20.6 26.8 27 24.5C24.8 27.6 20.7 28.8 16 28.8C11.3 28.8 7.2 27.6 5 24.5Z"
        fill="#E0A165"
      />
    </svg>
  );
}

export function SparkleGlyph({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 1.2L9.45 5.45L13.7 6.9L9.45 8.35L8 12.6L6.55 8.35L2.3 6.9L6.55 5.45L8 1.2Z"
        fill="#F0A24C"
      />
      <path
        d="M12.6 10.6L13.15 12.15L14.7 12.7L13.15 13.25L12.6 14.8L12.05 13.25L10.5 12.7L12.05 12.15L12.6 10.6Z"
        fill="#FAD199"
      />
    </svg>
  );
}
