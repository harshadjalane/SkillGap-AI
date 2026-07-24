import React from 'react';
import { StrengthItem, ResumeEnhancement } from '../types';
import { Award, Zap, Sparkles, ArrowRight, CheckCircle2, Edit3, Target } from 'lucide-react';

interface StrengthsAndTipsProps {
  strengths: StrengthItem[];
  enhancements: ResumeEnhancement[];
}

export const StrengthsAndTips: React.FC<StrengthsAndTipsProps> = ({ strengths, enhancements }) => {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* CANDIDATE STRENGTHS */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-xl shadow-2xl">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
          <Award className="h-5 w-5 text-amber-400" />
          <div>
            <h3 className="text-base font-bold text-white">Standout Strengths & Highlights</h3>
            <p className="text-xs text-slate-400">Key advantages found in your candidate profile</p>
          </div>
        </div>

        <div className="space-y-3.5">
          {strengths.map((s, idx) => (
            <div key={idx} className="rounded-xl border border-amber-500/20 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-amber-400" />
                  <h4 className="text-sm font-bold text-amber-200">{s.title}</h4>
                </div>
                {s.impact && (
                  <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                    {s.impact} Impact
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ATS RESUME ENHANCEMENTS */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-xl shadow-2xl">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
          <Edit3 className="h-5 w-5 text-cyan-400" />
          <div>
            <h3 className="text-base font-bold text-white">ATS Resume Optimization Tips</h3>
            <p className="text-xs text-slate-400">Suggested bullet point rewrites to increase JD match keywords</p>
          </div>
        </div>

        <div className="space-y-4">
          {enhancements.map((tip, idx) => (
            <div key={idx} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Section / Current Phrasing:
              </div>
              <p className="text-xs text-rose-300/90 font-mono bg-rose-950/30 p-2 rounded border border-rose-900/40">
                "{tip.originalOrSection}"
              </p>

              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold pt-1">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                <span>Suggested High-Impact Rewrite:</span>
              </div>
              <p className="text-xs text-emerald-200 font-mono bg-emerald-950/30 p-2.5 rounded border border-emerald-800/40 leading-relaxed">
                {tip.suggestedImprovement}
              </p>

              <p className="text-[11px] text-slate-400 italic pt-1">
                <span className="font-semibold text-slate-300">Rationale:</span> {tip.rationale}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
