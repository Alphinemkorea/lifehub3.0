import React, { useState } from 'react';
import {
  X,
  Code2,
  Sparkles,
  CheckCircle2,
  Copy
} from 'lucide-react';

export const PortfolioShowcaseModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const portfolioSummary = `
# Project: LifeHub — Full-Stack Personal Life Operating System

### Overview
LifeHub is an all-in-one personal life operating system that unifies physical wellbeing, personal finance, software engineering curriculum, goals, and private memories into a single, cohesive, intelligence-augmented platform.

### Tech Stack & Architecture:
- Frontend: React 18, Vite, Tailwind CSS, Lucide Icons, Mobile-first Responsive Layouts
- Backend: Node.js / Express, RESTful API endpoints
- Intelligence Layer: Google Gemini AI Assistant for cross-pillar pattern recognition & actionable recommendations
- Persistence: Multi-tenant partitioned data models with offline-first client sync
- Integrations: GitHub commit streak trackers, manual workout engine, Google Calendar sync

### Key Engineering Highlights:
- Cross-Pillar Intelligence: Correlates sleep & hydration logs against software engineering commit velocity and savings goals.
- Contextual Domain-Specific Captures: Strictly isolated quick-add modals tailored specifically to the active workspace.
- Multi-User Partitioning: Isolated workspaces for multiple users with private health, finance, education, and journal records.
`.trim();

  const handleCopySummary = () => {
    navigator.clipboard.writeText(portfolioSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 p-5 text-white shrink-0 relative flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-semibold mb-0.5">
                <Sparkles className="w-3 h-3" />
                <span>Architecture Specification</span>
              </div>
              <h2 className="text-lg font-bold">LifeHub — System Architecture</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {/* Architecture Diagram Card */}
          <div className="p-4 rounded-xl bg-slate-950 text-white font-mono text-xs space-y-2 overflow-x-auto">
            <div className="text-emerald-400 font-bold mb-1"># LifeHub System Architecture</div>
            <pre className="text-slate-300 leading-relaxed text-[11px]">
{`Frontend (React 18 + Vite + Tailwind CSS)
   │
   ├── Sidebar & Contextual Global Quick Add Engine
   │
   ├── Core Life Domains (Health, Finance, Education, Goals, Social, Calendar)
   │
   ▼
Backend (REST API + JWT Auth + Multi-User Partitioning)
   │
   ├── /api/health (Weight Logs, Workout Engine, Wellness Pacing)
   ├── /api/finance (Transactions, Accounts, Savings Goals)
   ├── /api/education (SE Modules, Assignments, Portfolio Repos)
   ├── /api/ai/chat (Cross-Pillar AI Intelligence Layer)
   │
   ▼
Persistence & Cross-Pillar Intelligence Engine`}
            </pre>
          </div>

          {/* Copy Button */}
          <div className="flex justify-end pt-2">
            <button
              onClick={handleCopySummary}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors shadow-2xs"
            >
              {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy Architecture Spec'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
