import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ScoreCard } from './components/ScoreCard';
import { SkillGapMatrix } from './components/SkillGapMatrix';
import { StrengthsAndTips } from './components/StrengthsAndTips';
import { CareerRoadmap } from './components/CareerRoadmap';
import { HistoryDrawer } from './components/HistoryDrawer';
import { TextInspectorModal } from './components/TextInspectorModal';
import { ExportModal } from './components/ExportModal';
import { AnalysisResult, AnalysisHistoryItem, PresetSample } from './types';
import { SAMPLE_PRESETS } from './data/samplePresets';
import { runClientFallbackAnalysis } from './utils/clientFallbackAnalyzer';
import { RefreshCw, Sparkles, X, ChevronRight, Layers, FileCheck } from 'lucide-react';

export default function App() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean | null>(null);

  // History state
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Modals state
  const [isInspectorOpen, setIsInspectorOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isPresetModalOpen, setIsPresetModalOpen] = useState<boolean>(false);

  // Active view tab when analysis exists
  const [activeTab, setActiveTab] = useState<'all' | 'skills' | 'strengths' | 'roadmap'>('all');

  // Load history & check server health on mount
  useEffect(() => {
    // Check backend health
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.status === 'ok') {
          setIsBackendConnected(true);
        } else {
          setIsBackendConnected(false);
        }
      })
      .catch(() => setIsBackendConnected(false));

    // Load localStorage history
    try {
      const saved = localStorage.getItem('skillgap_ai_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save analysis to history helper
  const saveToHistory = (result: AnalysisResult) => {
    const newItem: AnalysisHistoryItem = {
      id: 'hist_' + Date.now(),
      timestamp: new Date().toISOString(),
      jobTitle: result.jobTitle || 'Target Role',
      matchPercentage: result.matchPercentage,
      verdict: result.verdict,
      result,
    };

    const updated = [newItem, ...history].slice(0, 15); // keep max 15
    setHistory(updated);
    try {
      localStorage.setItem('skillgap_ai_history', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('skillgap_ai_history');
    } catch {
      // ignore
    }
  };

  // Main Analysis Handler
  const handleAnalyze = async (payload: {
    resumeText: string;
    pdfBase64?: string;
    jobDescription: string;
    jobTitle: string;
    resumeFileName?: string;
  }) => {
    setIsAnalyzing(true);

    try {
      // Attempt backend API call first
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: payload.resumeText,
          pdfBase64: payload.pdfBase64,
          jobDescription: payload.jobDescription,
          jobTitle: payload.jobTitle,
        }),
      });

      if (!response.ok) {
        throw new Error('Backend returned status ' + response.status);
      }

      const json = await response.json();
      if (json.success && json.data) {
        const result: AnalysisResult = json.data;
        setAnalysisResult(result);
        saveToHistory(result);
        setIsAnalyzing(false);
        return;
      }

      throw new Error(json.error || 'Invalid backend response structure');
    } catch (err: any) {
      console.warn('Backend API unavailable or error, switching to Client Fallback Mode:', err);
      // Dual-mode execution fallback
      setTimeout(() => {
        const fallbackResult = runClientFallbackAnalysis(
          payload.resumeText,
          payload.jobDescription,
          payload.jobTitle
        );
        setAnalysisResult(fallbackResult);
        saveToHistory(fallbackResult);
        setIsAnalyzing(false);
      }, 1500);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Background Gradient & Glow Effects */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-tr from-indigo-900/20 via-cyan-900/20 to-emerald-900/20 blur-[120px]" />
        <div className="absolute top-1/3 -left-40 h-[400px] w-[400px] rounded-full bg-indigo-950/30 blur-[100px]" />
        <div className="absolute bottom-10 -right-40 h-[400px] w-[400px] rounded-full bg-cyan-950/30 blur-[100px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Sticky Header */}
        <Header
          onOpenHistory={() => setIsHistoryOpen(true)}
          onSelectPresetModal={() => setIsPresetModalOpen(true)}
          onReset={handleReset}
          historyCount={history.length}
          isBackendConnected={isBackendConnected}
        />

        {/* Loading Overlay */}
        {isAnalyzing && <LoadingOverlay />}

        {/* Content View */}
        <main className="flex-1 pb-16">
          {!analysisResult ? (
            /* UPLOAD & INPUT FORM VIEW */
            <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          ) : (
            /* RESULTS DASHBOARD VIEW */
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
              {/* Back / Action Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <button onClick={handleReset} className="hover:text-cyan-400 transition font-medium">
                    Upload & Input
                  </button>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
                  <span className="text-white font-semibold">SkillGap Analysis Report</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5 text-slate-400" />
                    <span>Analyze Another Resume</span>
                  </button>
                </div>
              </div>

              {/* Score Card Banner */}
              <ScoreCard
                result={analysisResult}
                onOpenInspector={() => setIsInspectorOpen(true)}
                onOpenExport={() => setIsExportOpen(true)}
              />

              {/* Navigation Tabs */}
              <div className="flex rounded-xl border border-slate-800 bg-slate-900/90 p-1.5 text-xs font-semibold max-w-xl mx-auto">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`flex-1 rounded-lg py-2 transition text-center ${
                    activeTab === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Full Report
                </button>
                <button
                  onClick={() => setActiveTab('skills')}
                  className={`flex-1 rounded-lg py-2 transition text-center ${
                    activeTab === 'skills' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Skill Gap Matrix
                </button>
                <button
                  onClick={() => setActiveTab('strengths')}
                  className={`flex-1 rounded-lg py-2 transition text-center ${
                    activeTab === 'strengths' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ATS Rewrites
                </button>
                <button
                  onClick={() => setActiveTab('roadmap')}
                  className={`flex-1 rounded-lg py-2 transition text-center ${
                    activeTab === 'roadmap' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  AI Roadmap
                </button>
              </div>

              {/* Tab Views */}
              {(activeTab === 'all' || activeTab === 'skills') && (
                <SkillGapMatrix
                  matchedSkills={analysisResult.matchedSkills}
                  missingSkills={analysisResult.missingSkills}
                />
              )}

              {(activeTab === 'all' || activeTab === 'strengths') && (
                <StrengthsAndTips
                  strengths={analysisResult.strengths}
                  enhancements={analysisResult.resumeEnhancements}
                />
              )}

              {(activeTab === 'all' || activeTab === 'roadmap') && (
                <CareerRoadmap
                  roadmap={analysisResult.careerRoadmap}
                  recommendations={analysisResult.recommendations}
                />
              )}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-slate-800 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
          <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="flex items-center gap-1.5 font-medium">
              <span>SkillGap AI - Intelligent Resume Analyzer</span>
              <span className="text-slate-700">•</span>
              <span className="text-slate-400">Powered by Google Gemini 3.6 Flash</span>
            </p>
            <p className="text-slate-600">
              Dual-Mode Client/Server Engine • ATS Semantic Analysis
            </p>
          </div>
        </footer>

        {/* MODALS & DRAWERS */}
        <HistoryDrawer
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          history={history}
          onSelectHistoryItem={(item) => setAnalysisResult(item.result)}
          onClearHistory={handleClearHistory}
        />

        {analysisResult && (
          <>
            <TextInspectorModal
              isOpen={isInspectorOpen}
              onClose={() => setIsInspectorOpen(false)}
              result={analysisResult}
            />

            <ExportModal
              isOpen={isExportOpen}
              onClose={() => setIsExportOpen(false)}
              result={analysisResult}
            />
          </>
        )}

        {/* Sample Presets Selection Modal */}
        {isPresetModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
            <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-indigo-400" />
                  <h3 className="text-base font-bold text-white">Select Demo Sample Preset</h3>
                </div>
                <button
                  onClick={() => setIsPresetModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {SAMPLE_PRESETS.map((preset) => (
                  <div
                    key={preset.id}
                    onClick={() => {
                      setIsPresetModalOpen(false);
                      handleAnalyze({
                        resumeText: preset.resumeText,
                        jobDescription: preset.jobDescription,
                        jobTitle: preset.jobTitle,
                        resumeFileName: preset.resumeName,
                      });
                    }}
                    className="group cursor-pointer rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-cyan-500/50 hover:bg-slate-950/80"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white group-hover:text-cyan-300">
                        {preset.title}
                      </h4>
                      <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                        Run Demo
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Target Role: {preset.jobTitle}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {preset.tags.map((tag) => (
                        <span key={tag} className="rounded bg-slate-900 px-2 py-0.5 text-[10px] text-slate-400 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
