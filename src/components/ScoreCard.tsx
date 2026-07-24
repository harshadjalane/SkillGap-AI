import React from 'react';
import { AnalysisResult } from '../types';
import { Award, AlertCircle, CheckCircle2, XCircle, ArrowUpRight, ShieldCheck, Sparkles, Target, Zap } from 'lucide-react';

interface ScoreCardProps {
  result: AnalysisResult;
  onOpenInspector: () => void;
  onOpenExport: () => void;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ result, onOpenInspector, onOpenExport }) => {
  const { matchPercentage, verdict, summary, matchedSkills, missingSkills, jobTitle, candidateName } = result;

  // Determine score styling & color scheme
  let scoreColor = 'from-emerald-400 to-teal-500';
  let scoreBg = 'text-emerald-400';
  let badgeStyle = 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300';
  let VerdictIcon = CheckCircle2;

  if (matchPercentage >= 80) {
    scoreColor = 'from-emerald-400 to-teal-500';
    scoreBg = 'text-emerald-400';
    badgeStyle = 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300';
    VerdictIcon = CheckCircle2;
  } else if (matchPercentage >= 65) {
    scoreColor = 'from-amber-400 to-yellow-500';
    scoreBg = 'text-amber-400';
    badgeStyle = 'border-amber-500/30 bg-amber-500/10 text-amber-300';
    VerdictIcon = ShieldCheck;
  } else if (matchPercentage >= 45) {
    scoreColor = 'from-orange-500 to-rose-500';
    scoreBg = 'text-orange-400';
    badgeStyle = 'border-orange-500/30 bg-orange-500/10 text-orange-300';
    VerdictIcon = AlertCircle;
  } else {
    scoreColor = 'from-rose-500 to-red-600';
    scoreBg = 'text-rose-400';
    badgeStyle = 'border-rose-500/30 bg-rose-500/10 text-rose-300';
    VerdictIcon = XCircle;
  }

  // Calculate SVG stroke offset for gauge
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (matchPercentage / 100) * circumference;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl shadow-2xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Score Gauge & Verdict */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Radial Gauge */}
          <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
            <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 120 120">
              {/* Background Track */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Progress Ring */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className="transition-all duration-1000 ease-out"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                style={{
                  stroke: matchPercentage >= 80 ? '#10b981' : matchPercentage >= 65 ? '#f59e0b' : matchPercentage >= 45 ? '#f97316' : '#ef4444'
                }}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className={`text-3xl font-black tracking-tight ${scoreBg}`}>
                {matchPercentage}%
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Match Score
              </span>
            </div>
          </div>

          {/* Verdict and Summary */}
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${badgeStyle}`}>
                <VerdictIcon className="h-4 w-4" />
                <span>Verdict: {verdict}</span>
              </div>
              <span className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-400">
                Role: {jobTitle || 'Target Role'}
              </span>
            </div>

            <p className="max-w-xl text-xs text-slate-300 leading-relaxed sm:text-sm">
              {summary}
            </p>

            {/* Quick Metrics */}
            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span className="font-semibold">{matchedSkills.length}</span> Matched Skills
              </div>
              <div className="flex items-center gap-1.5 text-rose-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span className="font-semibold">{missingSkills.length}</span> Skill Gaps
              </div>
            </div>
          </div>
        </div>

        {/* Right: Quick Actions */}
        <div className="flex flex-wrap items-center justify-center lg:flex-col lg:items-end gap-2.5">
          <button
            onClick={onOpenInspector}
            className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
          >
            <Target className="h-3.5 w-3.5 text-cyan-400" />
            <span>Inspect Extracted Text</span>
          </button>

          <button
            onClick={onOpenExport}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-90"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Export Full Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};
