import React, { useState, useRef } from 'react';
import {
  Download,
  Upload,
  Calendar,
  FileSpreadsheet,
  Database,
  CheckCircle2,
  AlertCircle,
  X,
  Sparkles,
  FileText
} from 'lucide-react';
import { downloadCalendarICS } from '../utils/calendarExport.js';
import {
  exportTransactionsCSV,
  exportStudySessionsCSV,
  downloadCSVFile,
} from '../utils/exportHelpers.js';
import { exportAppDataAsJSON, importAppDataFromJSON } from '../utils/storage.js';
import { playClickSound, playSuccessChime } from '../utils/audioEffects.js';
import { triggerCelebrationConfetti } from '../utils/confetti.js';

export const DataBackupModal = ({ isOpen, onClose, data, onRestoreData }) => {
  const [importStatus, setImportStatus] = useState(null);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleDownloadJSON = () => {
    playClickSound();
    const jsonStr = exportAppDataAsJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `lifehub_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    playSuccessChime();
  };

  const handleDownloadCalendarICS = () => {
    playClickSound();
    downloadCalendarICS(data);
    playSuccessChime();
  };

  const handleDownloadFinanceCSV = () => {
    playClickSound();
    const csv = exportTransactionsCSV(data?.transactions || [], data?.user?.currencySymbol || 'KSh');
    if (!csv) {
      alert('No financial transactions recorded yet.');
      return;
    }
    downloadCSVFile(`lifehub_transactions_${new Date().toISOString().split('T')[0]}.csv`, csv);
    playSuccessChime();
  };

  const handleDownloadStudyCSV = () => {
    playClickSound();
    const csv = exportStudySessionsCSV(data?.studySessions || []);
    if (!csv) {
      alert('No study sessions recorded yet.');
      return;
    }
    downloadCSVFile(`lifehub_study_sessions_${new Date().toISOString().split('T')[0]}.csv`, csv);
    playSuccessChime();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonContent = event.target?.result;
        const restored = importAppDataFromJSON(jsonContent);
        if (restored) {
          setImportStatus('success');
          triggerCelebrationConfetti('fireworks');
          playSuccessChime();
          if (onRestoreData) {
            onRestoreData(restored);
          }
        } else {
          setImportStatus('error');
        }
      } catch (err) {
        setImportStatus('error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-5 sm:p-6 space-y-5 shadow-2xl border border-slate-200 dark:border-slate-800 text-xs max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold shadow-xs">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Data Backup, Restore & Calendar Sync
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Full data portability, Google Calendar sync, and CSV spreadsheet exports
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Calendar Sync Card */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200/80 dark:border-blue-800/60 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-blue-900 dark:text-blue-200 text-xs">
              <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Google Calendar / Apple Calendar Sync (.ics)</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Export all course assignment deadlines, exams, and savings targets into any calendar app.
            </p>
          </div>
          <button
            onClick={handleDownloadCalendarICS}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shrink-0 shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .ics</span>
          </button>
        </div>

        {/* CSV Spreadsheet Exports */}
        <div className="space-y-2">
          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider">
            CSV Spreadsheet Exports
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              onClick={handleDownloadFinanceCSV}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-left hover:border-slate-300 dark:hover:border-slate-600 transition-colors flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Finance Ledger</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">All transactions & amounts</span>
                </div>
              </div>
              <Download className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              onClick={handleDownloadStudyCSV}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-left hover:border-slate-300 dark:hover:border-slate-600 transition-colors flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Study Work Log</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Pomodoro sprint hours</span>
                </div>
              </div>
              <Download className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* JSON Full Workspace Backup & Restore */}
        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider">
            Full Workspace Backup & Restore (JSON)
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              onClick={handleDownloadJSON}
              className="p-3.5 rounded-2xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-left transition-colors flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Download className="w-4 h-4 text-emerald-400" />
                <div>
                  <span className="font-bold block">Save Full JSON Backup</span>
                  <span className="text-[10px] text-slate-300">Download snapshot of all pillars</span>
                </div>
              </div>
            </button>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-left transition-colors flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Upload className="w-4 h-4 text-blue-500" />
                  <div>
                    <span className="font-bold block">Restore Backup</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Import .json snapshot</span>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {importStatus === 'success' && (
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Workspace snapshot restored successfully! All records updated.</span>
            </div>
          )}

          {importStatus === 'error' && (
            <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Invalid backup file. Please select a valid LifeHub JSON snapshot.</span>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
