import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, Loader2, Sparkles, Brain, FileSearch, Target } from 'lucide-react';

const STEPS = [
  { id: 1, title: 'Parsing PDF & Cleaning Resume Text', icon: FileSearch },
  { id: 2, title: 'Extracting Candidate Technical & Soft Skills', icon: Brain },
  { id: 3, title: 'Performing Semantic Matching with Employer JD', icon: Target },
  { id: 4, title: 'Identifying Missing Skill Gaps & Priority Levels', icon: Cpu },
  { id: 5, title: 'Generating AI Career Coaching & ATS Bullet Tips', icon: Sparkles },
];

export const LoadingOverlay: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl text-center">
        {/* Animated Glow Logo */}
        <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-0.5 shadow-xl shadow-cyan-500/20">
          <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-slate-950">
            <Cpu className="h-8 w-8 animate-pulse text-cyan-400" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-white">SkillGap AI Analyzer</h3>
        <p className="mt-1 text-xs text-slate-400">Deep Gemini 3.6 Flash Neural Analysis</p>

        {/* Step Progress List */}
        <div className="mt-6 space-y-3 text-left">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isDone = index < currentStep;
            const isCurrent = index === currentStep;

            return (
              <div
                key={step.id}
                className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                  isDone
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : isCurrent
                    ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-300 shadow-md shadow-cyan-500/10'
                    : 'border-slate-800 bg-slate-950/50 text-slate-500'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : isCurrent ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-cyan-400" />
                ) : (
                  <Icon className="h-4 w-4 shrink-0 text-slate-600" />
                )}

                <span className="text-xs font-medium">{step.title}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
