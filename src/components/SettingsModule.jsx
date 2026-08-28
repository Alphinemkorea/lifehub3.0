import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Shield,
  Download,
  Upload,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Sliders,
  DollarSign,
  Sun,
  Moon,
  Users,
  Sparkles,
  Layers,
  Award,
  Flame,
  Calendar,
  Image as ImageIcon,
  Smartphone,
  Laptop
} from 'lucide-react';
import { exportAppDataAsJSON, importAppDataFromJSON, resetToMockData } from '../utils/storage.js';
import { WALLPAPERS } from '../assets/wallpapers.js';

export const SettingsModule = ({
  data,
  theme = 'light',
  onSetTheme,
  onToggleTheme,
  onUpdateUserProfile,
  onResetData,
  onOpenCustomizer,
  onOpenAuthModal,
  onOpenBackup,
  onOpenLifeScore,
  onOpenTrophyCase,
}) => {
  const [name, setName] = useState(data?.user?.name || '');
  const [currency, setCurrency] = useState(data?.user?.currencySymbol || 'KSh');
  const [role, setRole] = useState(data?.user?.role || '');
  const [missionTitle, setMissionTitle] = useState(data?.user?.currentMissionTitle || '');
  const [missionInst, setMissionInst] = useState(data?.user?.currentMissionInstitution || '');
  const [missionProgress, setMissionProgress] = useState(data?.user?.currentMissionProgress || 0);
  const [dailyQuote, setDailyQuote] = useState(data?.user?.dailyQuote || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateUserProfile({
      name: name.trim() || 'Alex',
      currencySymbol: currency.trim() || 'KSh',
      role: role.trim() || 'Student & Builder',
      currentMissionTitle: missionTitle.trim(),
      currentMissionInstitution: missionInst.trim(),
      currentMissionProgress: Number(missionProgress) || 0,
      dailyQuote: dailyQuote.trim(),
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleExport = () => {
    const jsonStr = exportAppDataAsJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lifehub-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        const imported = importAppDataFromJSON(content);
        if (imported) {
          window.location.reload();
        } else {
          alert('Failed to parse backup JSON file.');
        }
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (window.confirm('Reset all app data to sample state? Any new changes will be replaced.')) {
      onResetData();
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold">
            <SettingsIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Settings & Multi-User Setup</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Manage user profile, active pillars, appearance theme, and local backups.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onOpenCustomizer && (
            <button
              onClick={onOpenCustomizer}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-sm cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Customize Pillars</span>
            </button>
          )}

          {onOpenAuthModal && (
            <button
              onClick={onOpenAuthModal}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Switch User</span>
            </button>
          )}
        </div>
      </div>

      {/* Theme / Appearance Customizer Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4 transition-colors">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-500" />
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Appearance & Interface Theme</h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 capitalize">
            Active: {theme} Mode
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Light Theme Card */}
          <button
            onClick={() => onSetTheme && onSetTheme('light')}
            className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer group ${
              theme === 'light'
                ? 'border-sky-600 bg-sky-50/40 dark:bg-sky-950/20 ring-2 ring-sky-500/20 shadow-xs'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
            }`}
          >
            <div className="w-full">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400">
                    <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-slate-100 block">Light Mode</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">Sunrise & Ocean Dawn Atmosphere</span>
                  </div>
                </div>
                {theme === 'light' && (
                  <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                )}
              </div>

              {/* Wallpaper Previews (Laptop + Phone) */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="col-span-2 relative rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 aspect-16/9 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={WALLPAPERS.light.desktop}
                    alt="Laptop Light Wallpaper"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded-md bg-slate-900/60 backdrop-blur-xs text-[10px] font-medium text-white flex items-center gap-1">
                    <Laptop className="w-2.5 h-2.5" />
                    <span>Laptop</span>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 aspect-9/16 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={WALLPAPERS.light.phone}
                    alt="Phone Light Wallpaper"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 left-1 px-1 py-0.5 rounded-md bg-slate-900/60 backdrop-blur-xs text-[9px] font-medium text-white flex items-center gap-0.5">
                    <Smartphone className="w-2.5 h-2.5" />
                    <span>Phone</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              🌅 {WALLPAPERS.light.name}
            </div>
          </button>

          {/* Dark Theme Card */}
          <button
            onClick={() => onSetTheme && onSetTheme('dark')}
            className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer group ${
              theme === 'dark'
                ? 'border-sky-600 bg-sky-50/40 dark:bg-sky-950/30 ring-2 ring-sky-500/20 shadow-xs'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
            }`}
          >
            <div className="w-full">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-800 text-sky-400">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-slate-100 block">Dark Mode</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">Starry Sky & Glowing Cosmos</span>
                  </div>
                </div>
                {theme === 'dark' && (
                  <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                )}
              </div>

              {/* Wallpaper Previews (Laptop + Phone) */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="col-span-2 relative rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 aspect-16/9 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={WALLPAPERS.dark.desktop}
                    alt="Laptop Dark Wallpaper"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded-md bg-slate-900/60 backdrop-blur-xs text-[10px] font-medium text-white flex items-center gap-1">
                    <Laptop className="w-2.5 h-2.5" />
                    <span>Laptop</span>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 aspect-9/16 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={WALLPAPERS.dark.phone}
                    alt="Phone Dark Wallpaper"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 left-1 px-1 py-0.5 rounded-md bg-slate-900/60 backdrop-blur-xs text-[9px] font-medium text-white flex items-center gap-0.5">
                    <Smartphone className="w-2.5 h-2.5" />
                    <span>Phone</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              ✨ {WALLPAPERS.dark.name}
            </div>
          </button>
        </div>
      </div>

      {/* Grid Layout for Profile Details & Backup */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Columns: Profile Details Form */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4 transition-colors">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">User Identity & Currency</h3>
            </div>
            {savedSuccess && (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-pulse">
                <CheckCircle2 className="w-3.5 h-3.5" /> Saved!
              </span>
            )}
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Display Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Preferred Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden"
                >
                  <option value="KSh">KSh — Kenyan Shilling</option>
                  <option value="$">$ — US Dollar</option>
                  <option value="€">€ — Euro</option>
                  <option value="£">£ — British Pound</option>
                  <option value="¥">¥ — Japanese Yen</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Primary Role / Identity</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Student & Software Builder"
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-1 focus:ring-sky-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Primary Mission / Goal</label>
                <input
                  type="text"
                  value={missionTitle}
                  onChange={(e) => setMissionTitle(e.target.value)}
                  placeholder="e.g. Software Engineering Degree"
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Institution / Target</label>
                <input
                  type="text"
                  value={missionInst}
                  onChange={(e) => setMissionInst(e.target.value)}
                  placeholder="e.g. University / Tech Org"
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-1 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Daily Motivational Quote</label>
              <textarea
                rows={2}
                value={dailyQuote}
                onChange={(e) => setDailyQuote(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 resize-none focus:outline-hidden focus:ring-1 focus:ring-sky-500"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition-colors shadow-2xs cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Local Data & Backup Management */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-2xs space-y-4 transition-colors">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Shield className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Backup & Privacy</h3>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Each user profile is isolated locally in your browser storage. You can export a JSON backup at any time or restore previously saved data.
            </p>

            <div className="space-y-2 pt-2">
              {onOpenBackup && (
                <button
                  onClick={onOpenBackup}
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" /> Open Backup & Calendar Sync Hub
                </button>
              )}

              <button
                onClick={handleExport}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Quick Export JSON
              </button>

              <label className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Import JSON Backup
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </label>

              <button
                onClick={handleReset}
                className="w-full py-2.5 px-4 rounded-xl border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold flex items-center justify-center gap-2 transition-all mt-4 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Workspace Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
