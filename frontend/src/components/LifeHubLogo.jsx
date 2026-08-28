import React from 'react';

/**
 * LifeHub Official Vector Brand Logo
 * High-fidelity, scalable SVG matching the official LifeHub mark.
 */
export const LifeHubLogo = ({
  size = 'md', // 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  showText = true,
  layout = 'horizontal', // 'horizontal' | 'vertical'
  className = '',
  textColor, // optional override
}) => {
  // Dimensions mapping
  const sizeMap = {
    xs: { icon: 22, text: 'text-sm' },
    sm: { icon: 30, text: 'text-base' },
    md: { icon: 38, text: 'text-xl' },
    lg: { icon: 52, text: 'text-2xl' },
    xl: { icon: 72, text: 'text-4xl' },
  };

  const dim = typeof size === 'number' ? { icon: size, text: 'text-xl' } : sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`inline-flex items-center select-none ${
        layout === 'vertical' ? 'flex-col justify-center text-center gap-1.5' : 'flex-row gap-2.5'
      } ${className}`}
    >
      {/* Scalable SVG Emblem */}
      <svg
        width={dim.icon}
        height={dim.icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm transition-transform duration-200 hover:scale-105"
        aria-label="LifeHub Logo"
      >
        <defs>
          {/* Radiant Sky-Cyan Primary Gradient */}
          <linearGradient id="lhCyanGrad" x1="20" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="35%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>

          {/* Deep Navy/Electric Wing Edge Gradient */}
          <linearGradient id="lhWingGrad" x1="10" y1="30" x2="90" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>

          {/* Core Figure & Rays Electric Glow */}
          <linearGradient id="lhCoreGrad" x1="30" y1="20" x2="70" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="60%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          {/* Subtle Dark Mode Glow Filter */}
          <filter id="lhGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Top 3 Ascending Rays */}
        <line x1="50" y1="7" x2="50" y2="13" stroke="url(#lhCoreGrad)" strokeWidth="3" strokeLinecap="round" />
        <line x1="39" y1="10" x2="42" y2="15" stroke="url(#lhCoreGrad)" strokeWidth="2.7" strokeLinecap="round" />
        <line x1="61" y1="10" x2="58" y2="15" stroke="url(#lhCoreGrad)" strokeWidth="2.7" strokeLinecap="round" />

        {/* 2. Overarching Glowing Crescent */}
        <path
          d="M 23,37 C 24,19 76,19 77,37 C 70,25 30,25 23,37 Z"
          fill="url(#lhCyanGrad)"
          filter="url(#lhGlow)"
        />

        {/* 3. Outer Embracing Wings / Base Arc */}
        {/* Left Wing */}
        <path
          d="M 18,34 C 17,55 35,74 50,81 C 37,72 26,56 29,39 C 30,36 21,30 18,34 Z"
          fill="url(#lhWingGrad)"
        />
        {/* Right Wing */}
        <path
          d="M 82,34 C 83,55 65,74 50,81 C 63,72 74,56 71,39 C 70,36 79,30 82,34 Z"
          fill="url(#lhWingGrad)"
        />

        {/* 4. Lower Sculpted Vessel Arc */}
        <path
          d="M 32,53 C 38,71 62,71 68,53 C 59,67 41,67 32,53 Z"
          fill="#0284c7"
          opacity="0.9"
        />

        {/* 5. Center Empowered Human Figure (Head + Arms in V/Y) */}
        {/* Head */}
        <circle cx="50" cy="38" r="4.5" fill="url(#lhCoreGrad)" />
        {/* Torso & Uplifted Arms */}
        <path
          d="M 50,68 L 50,48 L 38,36 M 50,48 L 62,36"
          stroke="url(#lhCoreGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Brand Text Typography */}
      {showText && (
        <div className="flex items-center tracking-tight font-extrabold leading-none">
          <span
            className={`${dim.text} ${
              textColor || 'text-slate-900 dark:text-white'
            } transition-colors`}
          >
            Life
          </span>
          <span
            className={`${dim.text} bg-linear-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent`}
          >
            Hub
          </span>
        </div>
      )}
    </div>
  );
};
