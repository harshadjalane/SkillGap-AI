import React from 'react';
import { RoadmapStep, Recommendation } from '../types';
import { Compass, Clock, CheckSquare, GraduationCap, ArrowRight, Lightbulb, Sparkles } from 'lucide-react';

interface CareerRoadmapProps {
  roadmap: RoadmapStep[];
  recommendations: Recommendation[];
}

export const CareerRoadmap: React.FC<CareerRoadmapProps> = ({ roadmap, recommendations }) => {
  return (
    <div className="space-y-6">
      {/* SECTION 1: ACTIONABLE CAREER ROADMAP */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-xl shadow-2xl">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Actionable AI Career Coaching Roadmap</h3>
            <p className="text-xs text-slate-400">Step-by-step guidance to close your skill gaps and reach 90%+ match score</p>
          </div>
        </div>

        {/* Timeline Steps */}
        <div className="relative space-y-6 pl-4 sm:pl-8 before:absolute before:left-2 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-cyan-500 before:to-emerald-500">
          {roadmap.map((step) => (
            <div key={step.step} className="relative group">
              {/* Step Circle Indicator */}
              <div className="absolute -left-6 sm:-left-8 top-1.5 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-slate-950 border-2 border-cyan-400 text-xs font-extrabold text-cyan-300 shadow-lg shadow-cyan-500/20">
                {step.step}
              </div>

              {/* Step Card */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 transition hover:border-slate-700 hover:bg-slate-950">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                    {step.title}
                  </h4>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300 shrink-0">
                    <Clock className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Est. Time: {step.estimatedTime}</span>
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-300 leading-relaxed sm:text-sm">
                  {step.description}
                </p>

                {/* Targeted Skills Pills */}
                {step.targetSkills && step.targetSkills.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">Targeted Competencies:</span>
                    {step.targetSkills.map((skill, i) => (
                      <span key={i} className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: HIGH-PRIORITY RECOMMENDATIONS */}
      {recommendations && recommendations.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-xl shadow-2xl">
          <div className="mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
            <Lightbulb className="h-5 w-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Recommended Projects & Certifications</h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="rounded bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 text-[10px] font-bold text-indigo-300 uppercase">
                      {rec.category}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      rec.priority === 'High' ? 'bg-rose-500/10 text-rose-300' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {rec.priority} Priority
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white">{rec.action}</h4>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {rec.rationale}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
