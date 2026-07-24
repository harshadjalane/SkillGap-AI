import React from 'react';
import { AnalysisResult } from '../types';
import { X, FileText, Briefcase, Copy, Check } from 'lucide-react';

interface TextInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: AnalysisResult;
}

export const TextInspectorModal: React.FC<TextInspectorModalProps> = ({ isOpen, onClose, result }) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleCopyText = () => {
    navigator.clipboard.writeText(`RESUME TEXT:\n${result.extractedResumeText}\n\nJOB DESCRIPTION:\n${result.jobDescription}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="flex h-full max-h-[85vh] w-full max-w-4xl flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white">Extracted Text Inspector</h3>
            <p className="text-xs text-slate-400">Verify extracted resume contents and raw Job Description text</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
              <span>{copied ? 'Copied' : 'Copy All'}</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="mt-4 grid flex-1 gap-4 overflow-hidden md:grid-cols-2">
          {/* Resume Text */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-cyan-400">
              <FileText className="h-4 w-4" />
              <span>Extracted Resume Text</span>
            </div>
            <textarea
              readOnly
              value={result.extractedResumeText}
              className="flex-1 w-full resize-none bg-transparent font-mono text-xs text-slate-300 focus:outline-none"
            />
          </div>

          {/* Job Description Text */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Briefcase className="h-4 w-4" />
              <span>Target Job Description</span>
            </div>
            <textarea
              readOnly
              value={result.jobDescription}
              className="flex-1 w-full resize-none bg-transparent font-mono text-xs text-slate-300 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
