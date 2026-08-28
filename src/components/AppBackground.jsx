import React from 'react';
import { WALLPAPERS } from '../assets/wallpapers.js';

export const AppBackground = ({ activeTab = 'home', theme = 'light' }) => {
  // Define page-specific ambient glow tint overlays
  const getAmbientTheme = () => {
    switch (activeTab) {
      case 'finance':
        return {
          glow1: 'bg-emerald-500/12 dark:bg-emerald-500/18',
          glow2: 'bg-teal-500/10 dark:bg-teal-500/14',
          accent: 'from-emerald-500/8 via-teal-500/6 to-transparent',
        };
      case 'education':
        return {
          glow1: 'bg-blue-500/14 dark:bg-blue-500/18',
          glow2: 'bg-indigo-500/10 dark:bg-indigo-500/14',
          accent: 'from-blue-500/8 via-indigo-500/6 to-transparent',
        };
      case 'career':
        return {
          glow1: 'bg-sky-500/12 dark:bg-sky-500/18',
          glow2: 'bg-blue-600/10 dark:bg-blue-600/14',
          accent: 'from-sky-500/8 via-blue-500/6 to-transparent',
        };
      case 'health':
        return {
          glow1: 'bg-rose-500/12 dark:bg-rose-500/16',
          glow2: 'bg-amber-500/10 dark:bg-amber-500/12',
          accent: 'from-rose-500/8 via-amber-500/6 to-transparent',
        };
      case 'social':
        return {
          glow1: 'bg-fuchsia-500/12 dark:bg-fuchsia-500/16',
          glow2: 'bg-pink-500/10 dark:bg-pink-500/12',
          accent: 'from-fuchsia-500/8 via-pink-500/6 to-transparent',
        };
      case 'goals':
        return {
          glow1: 'bg-amber-500/14 dark:bg-amber-500/18',
          glow2: 'bg-orange-500/10 dark:bg-orange-500/12',
          accent: 'from-amber-500/8 via-orange-500/6 to-transparent',
        };
      case 'calendar':
        return {
          glow1: 'bg-teal-500/12 dark:bg-teal-500/16',
          glow2: 'bg-cyan-500/10 dark:bg-cyan-500/12',
          accent: 'from-teal-500/8 via-cyan-500/6 to-transparent',
        };
      case 'ai':
        return {
          glow1: 'bg-purple-500/16 dark:bg-purple-500/22',
          glow2: 'bg-indigo-500/14 dark:bg-indigo-500/16',
          accent: 'from-purple-500/10 via-indigo-500/8 to-transparent',
        };
      case 'analytics':
        return {
          glow1: 'bg-sky-500/12 dark:bg-sky-500/16',
          glow2: 'bg-indigo-500/10 dark:bg-indigo-500/14',
          accent: 'from-sky-500/8 via-indigo-500/6 to-transparent',
        };
      case 'reviews':
        return {
          glow1: 'bg-violet-500/12 dark:bg-violet-500/16',
          glow2: 'bg-purple-500/10 dark:bg-purple-500/12',
          accent: 'from-violet-500/8 via-purple-500/6 to-transparent',
        };
      case 'settings':
      case 'connections':
        return {
          glow1: 'bg-slate-400/10 dark:bg-slate-700/18',
          glow2: 'bg-sky-500/10 dark:bg-sky-500/12',
          accent: 'from-slate-400/6 via-sky-500/6 to-transparent',
        };
      case 'home':
      default:
        return {
          glow1: 'bg-sky-500/12 dark:bg-sky-500/18',
          glow2: 'bg-purple-500/10 dark:bg-purple-500/14',
          accent: 'from-sky-500/8 via-purple-500/6 to-transparent',
        };
    }
  };

  const themeConfig = getAmbientTheme();

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      {/* 1. LIGHT MODE WALLPAPERS (Sunrise / Dawn Ocean Horizon) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
          theme === 'light' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Laptop / Desktop Landscape Wallpaper */}
        <img
          src={WALLPAPERS.light.desktop}
          alt="Sunrise Ocean Horizon Wallpaper (Laptop)"
          referrerPolicy="no-referrer"
          className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center scale-[1.02] transform-gpu"
        />

        {/* Phone / Mobile Portrait Wallpaper */}
        <img
          src={WALLPAPERS.light.phone}
          alt="Sunrise Ocean Clouds Wallpaper (Phone)"
          referrerPolicy="no-referrer"
          className="block sm:hidden absolute inset-0 w-full h-full object-cover object-center scale-[1.02] transform-gpu"
        />

        {/* Light Mode Contrast Enhancer & Glass Wash */}
        <div className="absolute inset-0 bg-white/45 dark:bg-transparent backdrop-blur-[1.5px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-slate-50/40 to-slate-100/50" />
      </div>

      {/* 2. DARK MODE WALLPAPERS (Glowing Stars in Deep Night Sky & Galaxy) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
          theme === 'dark' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Laptop / Desktop Landscape Wallpaper */}
        <img
          src={WALLPAPERS.dark.desktop}
          alt="Starry Night Sky Wallpaper (Laptop)"
          referrerPolicy="no-referrer"
          className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center scale-[1.02] transform-gpu"
        />

        {/* Phone / Mobile Portrait Wallpaper */}
        <img
          src={WALLPAPERS.dark.phone}
          alt="Dark Field & Glowing Stars Wallpaper (Phone)"
          referrerPolicy="no-referrer"
          className="block sm:hidden absolute inset-0 w-full h-full object-cover object-center scale-[1.02] transform-gpu"
        />

        {/* Dark Mode Contrast Enhancer & Midnight Wash */}
        <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/30 to-slate-950/50" />
      </div>

      {/* 3. DYNAMIC PAGE AMBIENT GLOW ORBS (Blends seamlessly with active pillar theme) */}
      <div
        className={`absolute -top-24 sm:-top-40 md:-top-56 right-[-10%] sm:right-[5%] md:right-[15%] w-[280px] sm:w-[480px] md:w-[650px] lg:w-[800px] h-[280px] sm:h-[480px] md:h-[650px] lg:h-[800px] rounded-full blur-3xl sm:blur-[100px] md:blur-[140px] transition-all duration-700 ease-in-out opacity-75 ${themeConfig.glow1}`}
      />

      <div
        className={`absolute bottom-[-10%] sm:bottom-[-20%] left-[-10%] sm:left-[5%] md:left-[10%] w-[250px] sm:w-[420px] md:w-[580px] lg:w-[700px] h-[250px] sm:h-[420px] md:h-[580px] lg:h-[700px] rounded-full blur-3xl sm:blur-[100px] md:blur-[140px] transition-all duration-700 ease-in-out opacity-65 ${themeConfig.glow2}`}
      />

      {/* Center Subtle Atmospheric Ray */}
      <div
        className={`hidden sm:block absolute top-1/4 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl h-96 bg-radial ${themeConfig.accent} rounded-full blur-3xl opacity-40 transition-all duration-700`}
      />

      {/* 4. TACTILE MICRO-GRID TEXTURE (Adds high-end studio polish) */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.035] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:32px_32px]"
      />
    </div>
  );
};
