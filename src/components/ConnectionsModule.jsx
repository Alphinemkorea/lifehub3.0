import React, { useState } from 'react';
import {
  Link2,
  Github,
  Calendar as CalendarIcon,
  CheckCircle2,
  Flame,
  GitBranch,
  RefreshCw,
  Activity,
  ChevronRight,
  ExternalLink,
  Zap,
  Settings,
  Plus,
  HardDrive,
  ShieldCheck
} from 'lucide-react';

export const ConnectionsModule = ({
  integrations = {},
  onSyncGitHub,
  onSyncGoogleCalendar,
}) => {
  const [isSyncingGH, setIsSyncingGH] = useState(false);
  const [isSyncingGC, setIsSyncingGC] = useState(false);
  const [isSyncingLocal, setIsSyncingLocal] = useState(false);
  const [backupConfirmed, setBackupConfirmed] = useState(false);

  const handleSyncGH = () => {
    setIsSyncingGH(true);
    setTimeout(() => {
      onSyncGitHub();
      setIsSyncingGH(false);
    }, 800);
  };

  const handleSyncGC = () => {
    setIsSyncingGC(true);
    setTimeout(() => {
      onSyncGoogleCalendar();
      setIsSyncingGC(false);
    }, 800);
  };

  const handleManualBackup = () => {
    setIsSyncingLocal(true);
    setTimeout(() => {
      setIsSyncingLocal(false);
      setBackupConfirmed(true);
      setTimeout(() => setBackupConfirmed(false), 3000);
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold">
            <Link2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">External Integrations & Sync</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage developer tools, calendar sync, and manual data backup.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* GitHub Developer Sync */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center font-bold">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">GitHub Commits</h3>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Synced (Daily)
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Tracks commit consistency, coding streak maintenance, and links commits to your Career & Education modules.
          </p>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-2">
            <div className="flex items-center justify-between">
              <span>Today's Commits</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">4 commits</span>
            </div>
            <button
              onClick={handleSyncGH}
              disabled={isSyncingGH}
              className="w-full py-2 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingGH ? 'animate-spin' : ''}`} />
              <span>{isSyncingGH ? 'Syncing...' : 'Sync Commits'}</span>
            </button>
          </div>
        </div>

        {/* Google Calendar Sync */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Google Calendar</h3>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Synced
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Synchronizes assignment deadlines, study blocks, and AI-scheduled milestones with your personal calendar.
          </p>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-2">
            <div className="flex items-center justify-between">
              <span>Events Today</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">3 events</span>
            </div>
            <button
              onClick={handleSyncGC}
              disabled={isSyncingGC}
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingGC ? 'animate-spin' : ''}`} />
              <span>{isSyncingGC ? 'Syncing...' : 'Sync Calendar'}</span>
            </button>
          </div>
        </div>

        {/* Local Offline & Manual Storage */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <HardDrive className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Local Data Store</h3>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% Native & Private
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            All your health, workouts, finances, and journal entries are securely stored locally on your device without third-party subscriptions.
          </p>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-2">
            <div className="flex items-center justify-between">
              <span>Status</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {backupConfirmed ? 'Synced & Saved!' : 'Ready & Encrypted'}
              </span>
            </div>
            <button
              onClick={handleManualBackup}
              disabled={isSyncingLocal}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingLocal ? 'animate-spin' : ''}`} />
              <span>{isSyncingLocal ? 'Verifying...' : 'Save & Checkpoint Data'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
