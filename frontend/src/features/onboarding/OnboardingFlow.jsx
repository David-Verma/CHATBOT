import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/common/Button';
import {
  Code,
  GraduationCap,
  Briefcase,
  PenTool,
  Search,
  Sparkles,
  Zap,
  Layers,
  FileText,
  Brain,
  Shield,
  ArrowRight,
  Check,
} from 'lucide-react';

export const OnboardingFlow = () => {
  const navigate = useNavigate();
  const { user, completeOnboarding } = useAuth();

  const [step, setStep] = useState(1);
  const [useCase, setUseCase] = useState('Coding');
  const [responseStyle, setResponseStyle] = useState('Balanced');
  const [memoryEnabled, setMemoryEnabled] = useState(true);
  const [isFinishing, setIsFinishing] = useState(false);
  const [saveError, setSaveError] = useState('');

  const useCaseOptions = [
    { id: 'Coding', label: 'Coding & Engineering', desc: 'Syntax, debug, refactoring, algorithms', icon: Code },
    { id: 'Study', label: 'Study & Academics', desc: 'Assignments, concepts, exam prep, papers', icon: GraduationCap },
    { id: 'Work', label: 'Work & Business', desc: 'Strategy, email drafts, meetings, data', icon: Briefcase },
    { id: 'Writing', label: 'Creative & Writing', desc: 'Articles, copywriting, storytelling, scripts', icon: PenTool },
    { id: 'Research', label: 'Research & Synthesis', desc: 'Literature review, PDFs, citations', icon: Search },
    { id: 'General', label: 'General & Exploration', desc: 'Everyday answers, brainstorming, planning', icon: Sparkles },
  ];

  const responseOptions = [
    { id: 'Concise', label: 'Concise & Direct', desc: 'Short, code-first answers with minimal fluff.', icon: Zap },
    { id: 'Balanced', label: 'Balanced (Default)', desc: 'Clear overview with practical examples.', icon: Layers },
    { id: 'Detailed', label: 'Detailed & Exhaustive', desc: 'In-depth architectural breakdowns and edge cases.', icon: FileText },
  ];

  const handleFinish = async () => {
    setIsFinishing(true);
    setSaveError('');
    try {
      await completeOnboarding({
        useCase,
        responseStyle,
        memoryEnabled,
      });
      navigate('/chat');
    } catch (error) {
      setSaveError(error.message || 'Unable to save your workspace preferences.');
    } finally {
      setIsFinishing(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[#090A0F] text-slate-100 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-2xl relative z-10 space-y-8">
        {/* Step Progress Indicators */}
        <div className="flex items-center justify-center gap-3">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                step === s
                  ? 'w-12 bg-gradient-to-r from-cyan-400 to-indigo-500 shadow-glow-cyan'
                  : step > s
                  ? 'w-6 bg-indigo-500/60'
                  : 'w-6 bg-slate-800'
              }`}
            />
          ))}
        </div>

        {/* Card Frame */}
        <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
          {/* STEP 1: Use Case */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest font-mono">
                  STEP 1 OF 3
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  What will you use <span className="text-gradient-accent">Nexa</span> for?
                </h1>
                <p className="text-xs sm:text-sm text-slate-400">
                  Select your primary focus so Nexa can optimize its default context and suggested prompts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {useCaseOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = useCase === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setUseCase(opt.id)}
                      className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3.5 select-none ${
                        isSelected
                          ? 'bg-indigo-600/20 border-indigo-500 shadow-glow-sm'
                          : 'bg-[#0E111C]/80 border-white/5 hover:border-white/20 hover:bg-white/5'
                      }`}
                    >
                      <div
                        className={`p-2.5 rounded-xl shrink-0 ${
                          isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-white">{opt.label}</div>
                        <div className="text-xs text-slate-400">{opt.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setStep(2)}
                  className="group"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Response Style */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest font-mono">
                  STEP 2 OF 3
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  How should Nexa respond?
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Pick the default depth and verbosity that fits your workflow. You can adjust this anytime in Settings.
                </p>
              </div>

              <div className="space-y-3">
                {responseOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = responseStyle === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setResponseStyle(opt.id)}
                      className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 select-none ${
                        isSelected
                          ? 'bg-indigo-600/20 border-indigo-500 shadow-glow-sm'
                          : 'bg-[#0E111C]/80 border-white/5 hover:border-white/20 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`p-2.5 rounded-xl ${
                            isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{opt.label}</div>
                          <div className="text-xs text-slate-400">{opt.desc}</div>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-500 text-white'
                            : 'border-slate-700'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="ghost" size="md" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setStep(3)}
                  className="group"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              {saveError && <p className="text-sm text-rose-300" role="alert">{saveError}</p>}
            </div>
          )}

          {/* STEP 3: Memory & Privacy */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest font-mono">
                  STEP 3 OF 3
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Long-Term AI Memory
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Allow Nexa to remember important technical preferences and project context across chats.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0E111C]/90 border border-white/10 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-purple-500/20 border border-purple-400/30 text-purple-300 shrink-0">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">AI Memory Persistence</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                        Recommended
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Nexa remembers your preferred languages, frameworks, and past conversation insights so you never have to repeat instructions.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Shield className="w-4 h-4 text-cyan-400" />
                    <span>You can view, edit, or purge memories anytime in Settings.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMemoryEnabled(!memoryEnabled)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      memoryEnabled
                        ? 'bg-indigo-500 text-white shadow-glow-indigo'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {memoryEnabled ? 'Memory: ON' : 'Memory: OFF'}
                  </button>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="ghost" size="md" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleFinish}
                  isLoading={isFinishing}
                  className="shadow-glow-indigo"
                >
                  {isFinishing ? 'Configuring Workspace...' : 'Launch Nexa Workspace ✨'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
