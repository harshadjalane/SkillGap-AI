import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { X, Printer, Copy, Check, Download, FileText, Sparkles } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: AnalysisResult;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, result }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generateMarkdownReport = () => {
    return `# SkillGap AI - Resume Analysis Report
Target Role: ${result.jobTitle || 'Target Position'}
Match Score: ${result.matchPercentage}% | Verdict: ${result.verdict}
Analyzed Date: ${new Date(result.analyzedAt).toLocaleDateString()}

## Executive Summary
${result.summary}

## Key Skill Gaps Identified
${result.missingSkills.map((m) => `- **${m.name}** (${m.priority}): ${m.reason}`).join('\n')}

## Confirmed Matched Skills
${result.matchedSkills.map((s) => `- **${s.name}** (${s.category})`).join('\n')}

## Actionable AI Career Roadmap
${result.careerRoadmap.map((r) => `### Step ${r.step}: ${r.title} (Est. ${r.estimatedTime})\n${r.description}`).join('\n\n')}

## ATS Resume Rewrites
${result.resumeEnhancements.map((e) => `- **Original:** ${e.originalOrSection}\n  - **Suggested Rewrite:** ${e.suggestedImprovement}\n  - *Rationale:* ${e.rationale}`).join('\n\n')}
`;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateMarkdownReport());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">Export Analysis Report</h3>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Report Preview */}
        <div className="mt-4 flex-1 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-300">
          <pre className="whitespace-pre-wrap">{generateMarkdownReport()}</pre>
        </div>

        {/* Footer Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <Printer className="h-4 w-4 text-cyan-400" />
            <span>Print Report / Save PDF</span>
          </button>

          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied Markdown!' : 'Copy Markdown Report'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
