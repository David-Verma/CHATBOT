import React from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { PublicFooter } from '../../components/layout/PublicFooter';
import {
  Brain,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  Code2,
  Terminal,
  Database,
  Lock,
  Sparkles,
  Zap,
  CheckCircle2,
} from 'lucide-react';

export const AboutPage = () => {
  const problemsSolved = [
    {
      title: 'Context Amnesia in Everyday Work',
      problem:
        'Standard AI interfaces forget your project details the moment you start a new conversation. Developers waste time repeatedly specifying their programming language, framework versions, and styling libraries.',
      solution:
        'Chatly AI features an automated Context Memory Engine that extracts durable facts and injects them into future prompts without manual re-typing.',
    },
    {
      title: 'Single-Provider Vendor Lock-In',
      problem:
        'When an AI provider goes down or throttles rate limits, work comes to a complete halt. Different tasks also benefit from different inference models (speed vs deep reasoning).',
      solution:
        'Chatly AI integrates a modular multi-provider adapter layer supporting Groq LPU, Google Gemini 3.6 Flash, Mistral, and OpenRouter with automatic server-side failover.',
    },
    {
      title: 'Sensitive Code Privacy & Leaks',
      problem:
        'Leaving confidential technical conversations open in public workspaces or shared office screens exposes sensitive logic, database queries, and private architecture.',
      solution:
        'Chatly AI provides client-side and server-side PIN-locked conversations secured with cryptographic hashing, ensuring private threads remain unreadable without a PIN.',
    },
    {
      title: 'Isolated Document Knowledge',
      problem:
        'Manually copy-pasting 50-page technical specifications or API schemas into prompt boxes exceeds character limits and breaks syntax formatting.',
      solution:
        'Integrated file and document ingestion parses PDFs and technical text files, grounding subsequent conversations in your verified project documentation.',
    },
  ];

  const techPillars = [
    {
      title: 'Modular Client Architecture',
      subtitle: 'React 18 • Vite • TailwindCSS',
      desc: 'Engineered for sub-second page transitions, responsive layout hierarchy, and minimal client overhead. Built with atomic feature modules and custom streaming hooks.',
      icon: Code2,
    },
    {
      title: 'High-Performance API Services',
      subtitle: 'Node.js • Express • SSE Stream',
      desc: 'Layered controller-service architecture streaming Server-Sent Events (SSE) token-by-token directly from provider engines to the browser with zero buffer stall.',
      icon: Terminal,
    },
    {
      title: 'Isolated Persistence & Security',
      subtitle: 'MongoDB Atlas • JWT • Bcrypt',
      desc: 'Schema-governed models for users, conversations, messages, files, and memory contexts. Protected by strict session verification and input validation.',
      icon: Database,
    },
    {
      title: 'Resilient Multi-Provider Engine',
      subtitle: 'Groq • Gemini • Mistral • OpenRouter',
      desc: 'Abstracted adapter factory handling transient rate limits and timeout failovers gracefully across top open-weights and frontier reasoning systems.',
      icon: Cpu,
    },
  ];

  return (
    <div className="min-h-screen nexa-app-bg font-sans flex flex-col transition-colors duration-200">
      <PublicNavbar />

      <main className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto pt-8 pb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#171715] border border-[#292925] text-xs font-mono text-[#D6FF3F]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Platform Overview & Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F2F0EA] leading-tight">
            Built for developers who value context, speed, and control.
          </h1>

          <p className="text-sm sm:text-base text-[#A7A59D] leading-relaxed">
            Chatly AI was created to eliminate the repetitive friction in technical AI interactions. We treat conversations as living engineering workspaces rather than disposable chat windows.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/chat"
              className="px-5 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95 shadow-[0_0_20px_rgba(214,255,63,0.2)]"
            >
              <span>Launch Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/features"
              className="px-5 py-2.5 rounded-md bg-[#171715] hover:bg-[#1D1D1A] text-[#F2F0EA] border border-[#292925] hover:border-[#3A3933] font-medium text-xs sm:text-sm transition-all"
            >
              Explore Features
            </Link>
          </div>
        </div>

        {/* Vision & Problem Statement */}
        <div className="mb-16 space-y-6">
          <div className="text-left space-y-1">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              Product Vision
            </span>
            <h2 className="text-2xl font-heading font-bold text-[#F2F0EA]">
              Core Challenges Chatly AI Solves
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problemsSolved.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#111110] border border-[#292925] p-6 space-y-4 hover:border-[#3A3933] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-[#171715] border border-[#292925] flex items-center justify-center text-[#D6FF3F] font-mono text-xs font-bold">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-heading font-bold text-[#F2F0EA]">
                    {item.title}
                  </h3>
                </div>

                <div className="space-y-1.5 text-xs sm:text-sm">
                  <div className="text-[#F43F5E] font-mono text-[11px] uppercase tracking-wider">
                    The Problem
                  </div>
                  <p className="text-[#A7A59D] leading-relaxed">
                    {item.problem}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs sm:text-sm pt-2 border-t border-[#1D1D1A]">
                  <div className="text-[#D6FF3F] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D6FF3F]" />
                    Chatly AI Approach
                  </div>
                  <p className="text-[#F2F0EA] leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Architecture Pillars */}
        <div className="mb-16 space-y-6">
          <div className="text-left space-y-1">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              Engineering Stack
            </span>
            <h2 className="text-2xl font-heading font-bold text-[#F2F0EA]">
              Architectural Foundations
            </h2>
            <p className="text-xs sm:text-sm text-[#A7A59D]">
              Built with proven, modular technologies to ensure high reliability and zero downtime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {techPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-[#141412] border border-[#292925] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[#1D1D1A] border border-[#3A3933] flex items-center justify-center text-[#D6FF3F]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-[#A7A59D] bg-[#171715] px-2 py-0.5 rounded border border-[#292925]">
                      {pillar.subtitle}
                    </span>
                  </div>

                  <h3 className="text-base font-heading font-bold text-[#F2F0EA]">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Philosophy & Privacy Statement */}
        <div className="rounded-2xl bg-[#111110] border border-[#3A3933] p-8 sm:p-10 space-y-4 text-left">
          <div className="flex items-center gap-2 text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#D6FF3F]" />
            <span>Developer Privacy & Transparency Commitment</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F2F0EA]">
            No data brokerage. Clean workspace boundaries.
          </h3>

          <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed max-w-4xl">
            Chatly AI is designed as a direct productivity instrument. User data, uploaded documents, and conversation memory belong strictly to the authenticated account. Sensitive chats can be locked behind a local PIN at any time, and guest sessions leave no permanent traces.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-[#6F6D66]">
            <span>✓ Cryptographic PIN Hashing</span>
            <span>•</span>
            <span>✓ Token-based JWT Authentication</span>
            <span>•</span>
            <span>✓ Isolated MongoDB Collections</span>
          </div>
        </div>

        {/* Navigation CTAs */}
        <div className="mt-14 pt-8 border-t border-[#292925] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-4 text-[#A7A59D]">
            <Link to="/features" className="hover:text-[#D6FF3F] transition-colors">
              Features
            </Link>
            <span>•</span>
            <Link to="/models" className="hover:text-[#D6FF3F] transition-colors">
              AI Models
            </Link>
            <span>•</span>
            <Link to="/how-it-works" className="hover:text-[#D6FF3F] transition-colors">
              How It Works
            </Link>
          </div>

          <Link
            to="/chat"
            className="px-4 py-2 rounded-md bg-[#D6FF3F] text-[#0B0B0A] font-semibold text-xs hover:bg-[#A9CC25] transition-colors flex items-center gap-1.5"
          >
            <span>Start Chatting</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};
