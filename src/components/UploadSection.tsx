import React, { useState, useRef } from 'react';
import { Upload, FileText, Briefcase, Sparkles, X, Check, FileCheck, ArrowRight, Layers } from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/samplePresets';
import { PresetSample } from '../types';
import { extractTextFromPdf, convertFileToBase64 } from '../utils/pdfExtractor';

interface UploadSectionProps {
  onAnalyze: (payload: {
    resumeText: string;
    pdfBase64?: string;
    jobDescription: string;
    jobTitle: string;
    resumeFileName?: string;
  }) => void;
  isAnalyzing: boolean;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onAnalyze, isAnalyzing }) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [extractedPdfText, setExtractedPdfText] = useState<string>('');
  const [pdfBase64, setPdfBase64] = useState<string>('');
  const [rawResumeText, setRawResumeText] = useState<string>('');
  const [jobTitle, setJobTitle] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [isParsingPdf, setIsParsingPdf] = useState<boolean>(false);
  const [dragOver, setDragOver] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle File Drop / Select
  const handleFileSelect = async (selectedFile: File) => {
    setErrorMessage(null);
    if (!selectedFile) return;

    const validTypes = ['application/pdf', 'text/plain'];
    const isPdf = selectedFile.type === 'application/pdf' || selectedFile.name.toLowerCase().endsWith('.pdf');
    const isTxt = selectedFile.type === 'text/plain' || selectedFile.name.toLowerCase().endsWith('.txt');

    if (!isPdf && !isTxt) {
      setErrorMessage('Please upload a PDF or TXT file.');
      return;
    }

    setFile(selectedFile);
    setIsParsingPdf(true);

    try {
      const extracted = await extractTextFromPdf(selectedFile);
      setExtractedPdfText(extracted);

      if (isPdf) {
        const base64 = await convertFileToBase64(selectedFile);
        setPdfBase64(base64);
      } else {
        setPdfBase64('');
      }
    } catch (err: any) {
      console.error('File extraction error:', err);
      setErrorMessage(err?.message || 'Failed to parse file text. You can switch to "Paste Text" tab.');
    } finally {
      setIsParsingPdf(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handlePresetSelect = (preset: PresetSample) => {
    setErrorMessage(null);
    setFile(null);
    setPdfBase64('');
    setExtractedPdfText('');
    setRawResumeText(preset.resumeText);
    setJobTitle(preset.jobTitle);
    setJobDescription(preset.jobDescription);
    setActiveTab('text');
  };

  const handleClearFile = () => {
    setFile(null);
    setExtractedPdfText('');
    setPdfBase64('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const finalResumeText = activeTab === 'upload' ? extractedPdfText : rawResumeText;

    if (!finalResumeText && !pdfBase64) {
      setErrorMessage('Please upload a PDF resume or paste resume text.');
      return;
    }

    if (!jobDescription.trim() || jobDescription.trim().length < 20) {
      setErrorMessage('Please paste a detailed Job Description (at least 20 characters).');
      return;
    }

    onAnalyze({
      resumeText: finalResumeText,
      pdfBase64: pdfBase64 || undefined,
      jobDescription,
      jobTitle: jobTitle || 'Target Position',
      resumeFileName: file?.name || (activeTab === 'text' ? 'Pasted Resume Text' : 'Uploaded Resume'),
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Intro Hero Badge */}
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          <span>Gemini AI Semantic Skill Matcher</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Bridge Your <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">Career Skill Gap</span>
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Upload your resume and target job description to get instant compatibility scoring, missing requirement gaps, and actionable AI career advice.
        </p>

        {/* Preset Selector Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-indigo-400" /> Try Quick Demo Presets:
          </span>
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetSelect(preset)}
              className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-300"
            >
              {preset.role}
            </button>
          ))}
        </div>
      </div>

      {/* Main Card Form */}
      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-xl shadow-2xl sm:p-8">
        
        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs font-medium text-rose-300">
            <span>{errorMessage}</span>
            <button type="button" onClick={() => setErrorMessage(null)}>
              <X className="h-4 w-4 text-rose-400 hover:text-rose-200" />
            </button>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          {/* LEFT COLUMN: RESUME INPUT */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-semibold text-white">
                <FileText className="h-4 w-4 text-cyan-400" />
                <span>1. Candidate Resume</span>
              </label>

              {/* Toggle Tab */}
              <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('upload')}
                  className={`rounded-md px-3 py-1 transition ${
                    activeTab === 'upload' ? 'bg-indigo-600 font-medium text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Upload PDF
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('text')}
                  className={`rounded-md px-3 py-1 transition ${
                    activeTab === 'text' ? 'bg-indigo-600 font-medium text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Paste Text
                </button>
              </div>
            </div>

            {/* TAB CONTENT: UPLOAD PDF */}
            {activeTab === 'upload' ? (
              <div className="flex flex-1 flex-col justify-between">
                {!file ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`group flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${
                      dragOver
                        ? 'border-cyan-400 bg-cyan-950/20'
                        : 'border-slate-800 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-950/80'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.txt"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    />
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 transition group-hover:scale-110">
                      <Upload className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-medium text-slate-200">
                      Click to upload or drag & drop PDF resume
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Supports PDF or TXT up to 10MB
                    </p>
                  </div>
                ) : (
                  <div className="flex min-h-[220px] flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                            <FileCheck className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-white truncate max-w-[200px]">
                              {file.name}
                            </p>
                            <p className="text-xs text-slate-400">
                              {(file.size / 1024).toFixed(1)} KB • {isParsingPdf ? 'Parsing text...' : 'Ready'}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearFile}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                          title="Remove file"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Extracted Preview */}
                      <div className="mt-3">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                          Extracted Text Preview:
                        </span>
                        <div className="mt-1 max-h-[110px] overflow-y-auto rounded-lg bg-slate-900/90 p-2.5 text-xs text-slate-300 font-mono leading-relaxed border border-slate-800">
                          {isParsingPdf ? (
                            <span className="animate-pulse text-cyan-400">Extracting PDF contents...</span>
                          ) : (
                            extractedPdfText.slice(0, 300) + (extractedPdfText.length > 300 ? '...' : '')
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="mt-2 text-[11px] text-slate-500 text-right">
                      Text ready for Gemini deep analysis
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* TAB CONTENT: PASTE TEXT */
              <div className="flex min-h-[220px] flex-col">
                <textarea
                  value={rawResumeText}
                  onChange={(e) => setRawResumeText(e.target.value)}
                  placeholder="Paste candidate resume text here (Summary, Experience, Education, Skills)..."
                  className="h-full min-h-[220px] w-full resize-none rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-xs text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none font-mono"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                  <span>Chars: {rawResumeText.length}</span>
                  <span>Direct text mode</span>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: JOB DESCRIPTION INPUT */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-semibold text-white">
                <Briefcase className="h-4 w-4 text-emerald-400" />
                <span>2. Target Job Description (JD)</span>
              </label>
              <span className="text-xs text-slate-400">Employer Requirements</span>
            </div>

            {/* Optional Job Title */}
            <div className="mb-3">
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Job Title (e.g., Senior Full-Stack Engineer)"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Job Description Textarea */}
            <div className="flex flex-1 flex-col">
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste full Job Description text here including responsibilities, required technical skills, qualifications, and experience level..."
                className="h-full min-h-[170px] w-full resize-none rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>Chars: {jobDescription.length}</span>
                <span>{jobDescription.length >= 20 ? '✅ Ready' : 'Min 20 chars'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            disabled={isAnalyzing || isParsingPdf}
            className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 p-0.5 text-sm font-semibold text-white shadow-xl shadow-cyan-500/20 transition hover:shadow-cyan-500/30 disabled:opacity-50"
          >
            <span className="flex h-full w-full items-center justify-center gap-2 rounded-[10px] bg-slate-950 px-8 py-3.5 transition group-hover:bg-opacity-80">
              <Sparkles className="h-4 w-4 text-cyan-400 transition group-hover:rotate-12" />
              <span>{isAnalyzing ? 'Analyzing with SkillGap AI...' : 'Analyze Resume Compatibility'}</span>
              <ArrowRight className="h-4 w-4 text-emerald-400 transition group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};
