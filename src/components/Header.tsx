import React from 'react';
import { Sparkles, Cpu, History, RefreshCw, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

interface HeaderProps {
  onOpenHistory: () => void;
  onSelectPresetModal: () => void;
  onReset: () => void;
  historyCount: number;
  isBackendConnected: boolean | null;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenHistory,
  onSelectPresetModal,
  onReset,
  historyCount,
  isBackendConnected,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand / Title */}
        <div 
          onClick={onReset}
          className="flex cursor-pointer items-center gap-3 transition hover:opacity-90"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Cpu className="h-5 w-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                SkillGap <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">AI</span>
              </h1>
              <span className="hidden rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300 sm:inline-block">
                Resume Analyzer
              </span>
            </div>
            <p className="text-xs text-slate-400">Deep Semantic Skill & ATS Matching Engine</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Server Connection Indicator */}
          <div className="hidden items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-xs text-slate-300 md:flex">
            {isBackendConnected === true ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Backend: Connected</span>
              </>
            ) : isBackendConnected === false ? (
              <>
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                <span>Client Fallback Mode</span>
              </>
            ) : (
              <span className="animate-pulse text-slate-500">Checking server...</span>
            )}
          </div>

          {/* Sample Presets Button */}
          <button
            onClick={onSelectPresetModal}
            className="flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-500/20 hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Load Sample Demo</span>
            <span className="sm:hidden">Demo</span>
          </button>

          {/* History Drawer Trigger */}
          <button
            onClick={onOpenHistory}
            className="relative flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
            title="Analysis History"
          >
            <History className="h-3.5 w-3.5 text-slate-400" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-cyan-500 px-1 text-[10px] font-bold text-slate-950">
                {historyCount}
              </span>
            )}
          </button>

          {/* Reset button */}
          <button
            onClick={onReset}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-slate-700 hover:bg-slate-800 hover:text-slate-200"
            title="New Analysis"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
