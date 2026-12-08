import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { PublicFooter } from '../../components/layout/PublicFooter';
import {
  Brain,
  FileText,
  Cpu,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Lock,
} from 'lucide-react';
import { ChatVaultShowcase } from './ChatVaultShowcase';

export const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 'memory',
      title: 'Conversation memory',
      desc: 'Continue where you left off instead of explaining your tech stack or architecture again. Chatly AI retains key preferences across conversations.',
      icon: Brain,
      badge: 'Context Engine',
    },
    {
      id: 'documents',
      title: 'Document support',
      desc: 'Upload your notes, PDFs, or text files and ask grounded questions directly about their contents.',
      icon: FileText,
      badge: 'File Intelligence',
    },
    {
      id: 'models',
      title: 'Multiple AI models',
      desc: 'Switch seamlessly between Gemini, Groq LLaMA, and OpenRouter models depending on what your current task needs.',
      icon: Cpu,
      badge: 'Multi-Model',
    },
    {
      id: 'security',
      title: 'Quantum Chat Lock & Privacy Vault',
      desc: 'Lock confidential chats behind 4-digit PINs. Automated 3-attempt defense triggers email OTP lockdown to block unauthorized snooping.',
      icon: Lock,
      badge: '3-Fail OTP Defense',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Visit or Create Account',
      desc: 'Start instantly in Guest Mode or sign up in seconds to sync memory and files across devices.',
    },
    {
      step: '02',
      title: 'Start a conversation',
      desc: 'Select an AI model, attach technical documents, and ask complex coding or architectural questions.',
    },
    {
      step: '03',
      title: 'Save and continue later',
      desc: 'Your history, extracted memory facts, and uploaded documents remain safely saved for your next session.',
    },
  ];

  return (
    <div className="min-h-screen w-full nexa-app-bg font-sans overflow-x-hidden flex flex-col transition-colors duration-200">
      {/* Shared Public Navbar with Hover Previews */}
      <PublicNavbar />

      {/* HERO SECTION */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Version Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#171715] border border-[#292925] text-xs font-mono text-[#A7A59D] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#D6FF3F]" />
          <span>v3.0 — Chatly AI Workspace</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-bold text-[#F2F0EA] tracking-tight leading-[1.15] max-w-3xl mb-4">
          AI chat that actually remembers.
        </h1>

        {/* Realistic Subtitle */}
        <p className="text-sm sm:text-base text-[#A7A59D] max-w-2xl leading-relaxed mb-8">
          One unified workspace for technical conversations with long-term memory, document uploads, and flexible model selection.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-10">
          <Link to="/chat" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-[0_0_20px_rgba(214,255,63,0.2)]">
              Try the chatbot
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>

          <Link to="/how-it-works" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#171715] hover:bg-[#1D1D1A] text-[#F2F0EA] border border-[#3A3933] font-medium text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95">
              See how it works
            </button>
          </Link>
        </div>

        {/* Key Features Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#6F6D66] font-mono">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D6FF3F]" /> Instant Guest Mode
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D6FF3F]" /> Gemini & Groq Ready
          </span>
          <a
            href="#chat-vault"
            className="flex items-center gap-1.5 text-[#00FF66] hover:underline font-bold transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" /> Quantum Chat Lock (3-Fail OTP)
          </a>
        </div>

        {/* CHATBOT PREVIEW MOCKUP */}
        <div className="mt-12 w-full max-w-4xl rounded-xl bg-[#111110] border border-[#3A3933] shadow-lg overflow-hidden text-left">
          {/* Header Bar */}
          <div className="h-10 bg-[#171715] border-b border-[#292925] px-4 flex items-center justify-between font-mono text-xs text-[#6F6D66]">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#3A3933]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#3A3933]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#3A3933]" />
              <span className="ml-2 text-[#A7A59D]">chatly-workspace / session-04</span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="px-2 py-0.5 rounded bg-[#1D1D1A] border border-[#292925] text-[#D6FF3F]">
                Groq / LLaMA 3.3
              </span>
              <span className="hidden sm:inline text-[#A7A59D]">Memory: Active</span>
            </div>
          </div>

          {/* Conversation Area */}
          <div className="p-5 sm:p-6 space-y-5 text-xs sm:text-sm">
            {/* User Message */}
            <div className="flex items-start justify-end gap-3">
              <div className="max-w-xl p-3.5 rounded-lg bg-[#1D1D1A] border border-[#292925] text-[#F2F0EA] leading-relaxed">
                Explain JWT authentication in simple terms.
              </div>
            </div>

            {/* Assistant Response */}
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-md bg-[#000000] border border-[#3A3933] flex items-center justify-center text-[#D6FF3F] text-xs font-mono font-bold shrink-0">
                ✦
              </div>
              <div className="max-w-2xl p-4 rounded-lg bg-[#171715] border border-[#292925] text-[#A7A59D] space-y-3 leading-relaxed">
                <p className="text-[#F2F0EA]">
                  JWT (JSON Web Token) is basically a signed token that lets your server verify that a user is authenticated without needing to look up session data in a database on every request.
                </p>
                <div className="p-3 rounded bg-[#0B0B0A] border border-[#292925] font-mono text-xs text-[#D6FF3F] overflow-x-auto">
                  <code>
                    Header (Alg) . Payload (User ID) . Signature (Secret)
                  </code>
                </div>
                <p className="text-xs text-[#6F6D66]">
                  When a user logs in, the server returns the signed token. The client attaches it to subsequent API requests in the <span className="font-mono text-[#F2F0EA]">Authorization: Bearer</span> header.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#292925]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="text-left space-y-2">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              Features
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F2F0EA]">
              Built for everyday developer workflows.
            </h2>
            <p className="text-xs sm:text-sm text-[#A7A59D] max-w-xl">
              Practical tools designed to reduce repetitive context prompt engineering.
            </p>
          </div>
          <Link
            to="/features"
            className="text-xs font-mono text-[#D6FF3F] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>View All Features</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-6 rounded-lg bg-[#111110] border border-[#292925] hover:border-[#3A3933] transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-md bg-[#171715] border border-[#3A3933] flex items-center justify-center text-[#D6FF3F]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono text-[#6F6D66] px-2 py-0.5 rounded bg-[#171715] border border-[#292925]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#F2F0EA]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* QUANTUM CHAT LOCK & VAULT SHOWCASE */}
      <ChatVaultShowcase />

      {/* AI MODELS SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#292925]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="text-left space-y-2">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              AI Models
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F2F0EA]">
              Flexible model selection.
            </h2>
            <p className="text-xs sm:text-sm text-[#A7A59D] max-w-xl">
              Choose the right model depending on whether you need fast code generation or complex reasoning.
            </p>
          </div>
          <Link
            to="/models"
            className="text-xs font-mono text-[#D6FF3F] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Compare Models & Fallback</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-lg bg-[#111110] border border-[#292925] space-y-2">
            <div className="text-xs font-mono text-[#D6FF3F]">Gemini 3.6 Flash</div>
            <div className="text-sm font-bold text-[#F2F0EA]">Google DeepMind</div>
            <p className="text-xs text-[#A7A59D]">Fast response times with deep document reasoning capabilities.</p>
          </div>

          <div className="p-5 rounded-lg bg-[#111110] border border-[#292925] space-y-2">
            <div className="text-xs font-mono text-[#D6FF3F]">Groq (LLaMA / OSS)</div>
            <div className="text-sm font-bold text-[#F2F0EA]">Meta & Groq LPU</div>
            <p className="text-xs text-[#A7A59D]">Ultra-fast token output optimized for quick code assistance.</p>
          </div>

          <div className="p-5 rounded-lg bg-[#111110] border border-[#292925] space-y-2">
            <div className="text-xs font-mono text-[#D6FF3F]">OpenRouter Fallback</div>
            <div className="text-sm font-bold text-[#F2F0EA]">Multi-Provider Gateway</div>
            <p className="text-xs text-[#A7A59D]">Automatic server-side fallback ensures continuous availability.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / ABOUT SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#292925]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="text-left space-y-2">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F2F0EA]">
              Simple 3-step workflow.
            </h2>
            <p className="text-xs sm:text-sm text-[#A7A59D] max-w-xl">
              No complex setup required. Get started in less than a minute.
            </p>
          </div>
          <Link
            to="/how-it-works"
            className="text-xs font-mono text-[#D6FF3F] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Full Step-by-Step Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="p-6 rounded-lg bg-[#171715] border border-[#292925] space-y-3 relative"
            >
              <div className="text-xs font-mono font-bold text-[#D6FF3F]">
                {s.step}
              </div>
              <h3 className="text-base font-bold text-[#F2F0EA]">{s.title}</h3>
              <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ABOUT BLOCK */}
        <div className="mt-16 p-8 rounded-xl bg-[#111110] border border-[#3A3933] space-y-4 text-left">
          <div className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
            About Chatly AI
          </div>
          <h3 className="text-xl font-heading font-bold text-[#F2F0EA]">
            Designed for developers who work with AI daily.
          </h3>
          <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed max-w-3xl">
            Chatly AI provides persistent memory extraction, document knowledge grounding, and isolated workspace security so your AI assistant retains your project context across sessions.
          </p>
          <div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#D6FF3F] hover:underline"
            >
              <span>Read About Our Architecture & Vision</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Shared Public Footer */}
      <PublicFooter />
    </div>
  );
};
