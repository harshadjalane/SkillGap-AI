import React, { useState } from 'react';
import { AnalysisResult, MissingSkill, SkillItem } from '../types';
import { CheckCircle2, AlertTriangle, Filter, Search, ShieldAlert, Sparkles, BookOpen, Layers } from 'lucide-react';

interface SkillGapMatrixProps {
  matchedSkills: SkillItem[];
  missingSkills: MissingSkill[];
}

export const SkillGapMatrix: React.FC<SkillGapMatrixProps> = ({ matchedSkills, missingSkills }) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'matrix' | 'missing' | 'matched'>('matrix');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Extract unique categories across skills
  const categories = ['All', 'Critical Gaps', 'Technical', 'Frameworks & Libraries', 'Cloud & DevOps', 'Database', 'Tools & Methods', 'Soft Skills'];

  // Filter missing skills
  const filteredMissing = missingSkills.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.reason.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeFilter === 'All') return true;
    if (activeFilter === 'Critical Gaps') return item.priority === 'Critical';
    return item.category.toLowerCase().includes(activeFilter.toLowerCase());
  });

  // Filter matched skills
  const filteredMatched = matchedSkills.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeFilter === 'All' || activeFilter === 'Critical Gaps') return true;
    return item.category.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-xl shadow-2xl">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Semantic Skill Gap Matrix</h3>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            AI matched skills found in resume against required job description competencies
          </p>
        </div>

        {/* View Mode Tabs */}
        <div className="flex rounded-xl border border-slate-800 bg-slate-950 p-1 text-xs font-medium">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`rounded-lg px-3 py-1.5 transition ${
              activeTab === 'matrix' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Dual View ({matchedSkills.length + missingSkills.length})
          </button>
          <button
            onClick={() => setActiveTab('missing')}
            className={`rounded-lg px-3 py-1.5 transition ${
              activeTab === 'missing' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Missing Gaps ({missingSkills.length})
          </button>
          <button
            onClick={() => setActiveTab('matched')}
            className={`rounded-lg px-3 py-1.5 transition ${
              activeTab === 'matched' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Matched ({matchedSkills.length})
          </button>
        </div>
      </div>

      {/* Search & Category Filter Pills */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                activeFilter === cat
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-slate-950/80 text-slate-400 border border-slate-800 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative shrink-0 sm:w-48">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills..."
            className="w-full rounded-lg border border-slate-800 bg-slate-950 pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
          />
        </div>
      </div>

      {/* MATRIX LAYOUT */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* MISSING SKILL GAPS COLUMN */}
        {(activeTab === 'matrix' || activeTab === 'missing') && (
          <div className="flex flex-col rounded-xl border border-rose-500/20 bg-slate-950/60 p-4">
            <div className="mb-4 flex items-center justify-between border-b border-rose-500/20 pb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-rose-400" />
                <h4 className="text-sm font-bold text-rose-200">
                  Missing Skill Gaps ({filteredMissing.length})
                </h4>
              </div>
              <span className="text-[10px] font-semibold text-rose-400 uppercase tracking-wider">
                Action Required
              </span>
            </div>

            {filteredMissing.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No missing skill gaps found matching filter criteria.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredMissing.map((gap, idx) => {
                  let priorityBadge = 'bg-rose-500/10 text-rose-300 border-rose-500/30';
                  if (gap.priority === 'Important') priorityBadge = 'bg-amber-500/10 text-amber-300 border-amber-500/30';
                  if (gap.priority === 'Nice-to-have') priorityBadge = 'bg-slate-800 text-slate-300 border-slate-700';

                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-rose-500/20 bg-slate-900/90 p-3.5 transition hover:border-rose-500/40"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-sm font-bold text-white">{gap.name}</span>
                          <span className="ml-2 text-[10px] text-slate-400">({gap.category})</span>
                        </div>
                        <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${priorityBadge}`}>
                          {gap.priority}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                        <span className="text-slate-400 font-medium">Why Employer Needs It:</span> {gap.reason}
                      </p>
                      {gap.suggestedAction && (
                        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-cyan-300 bg-cyan-950/30 p-2 rounded-lg border border-cyan-800/40">
                          <BookOpen className="h-3 w-3 shrink-0 text-cyan-400" />
                          <span>{gap.suggestedAction}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* MATCHED SKILLS COLUMN */}
        {(activeTab === 'matrix' || activeTab === 'matched') && (
          <div className="flex flex-col rounded-xl border border-emerald-500/20 bg-slate-950/60 p-4">
            <div className="mb-4 flex items-center justify-between border-b border-emerald-500/20 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <h4 className="text-sm font-bold text-emerald-200">
                  Matched Candidate Skills ({filteredMatched.length})
                </h4>
              </div>
              <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">
                Confirmed In Resume
              </span>
            </div>

            {filteredMatched.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No matched skills found matching filter criteria.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {filteredMatched.map((skill, idx) => (
                  <div
                    key={idx}
                    className="group relative flex flex-col rounded-xl border border-emerald-500/20 bg-slate-900/90 p-3 transition hover:border-emerald-500/50 w-full sm:w-[calc(50%-0.25rem)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white group-hover:text-emerald-300">
                        {skill.name}
                      </span>
                      {skill.level && (
                        <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
                          {skill.level}
                        </span>
                      )}
                    </div>
                    <span className="mt-1 text-[10px] text-slate-400">{skill.category}</span>
                    {skill.context && (
                      <p className="mt-1 text-[11px] text-slate-300 line-clamp-2 italic">
                        "{skill.context}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
