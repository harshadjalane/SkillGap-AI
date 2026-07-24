import React from 'react';
import { AnalysisHistoryItem } from '../types';
import { History, X, Trash2, ArrowRight, CheckCircle2, ShieldAlert, Award } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: AnalysisHistoryItem[];
  onSelectHistoryItem: (item: AnalysisHistoryItem) => void;
  onClearHistory: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistoryItem,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Analysis History</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* List */}
        <div className="mt-4 flex-1 overflow-y-auto space-y-3">
          {history.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              No previous resume analyses saved yet.
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectHistoryItem(item);
                  onClose();
                }}
                className="group cursor-pointer rounded-xl border border-slate-800 bg-slate-950/80 p-4 transition hover:border-cyan-500/50 hover:bg-slate-950"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white group-hover:text-cyan-300">
                    {item.jobTitle || 'Target Role'}
                  </span>
                  <span className={`rounded-md px-2 py-0.5 text-xs font-extrabold ${
                    item.matchPercentage >= 80 ? 'bg-emerald-500/10 text-emerald-400' :
                    item.matchPercentage >= 65 ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {item.matchPercentage}% Match
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Verdict: {item.verdict}</span>
                  <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="mt-4 border-t border-slate-800 pt-4 flex justify-between items-center">
            <span className="text-xs text-slate-500">{history.length} Saved Analyses</span>
            <button
              onClick={onClearHistory}
              className="flex items-center gap-1.5 text-xs font-medium text-rose-400 hover:text-rose-300 transition"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear History</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
