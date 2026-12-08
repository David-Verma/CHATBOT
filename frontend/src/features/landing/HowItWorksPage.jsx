import React from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { PublicFooter } from '../../components/layout/PublicFooter';
import {
  Globe,
  UserCheck,
  MessageSquarePlus,
  Cpu,
  Code2,
  UploadCloud,
  Brain,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Terminal,
  ShieldCheck,
} from 'lucide-react';

export const HowItWorksPage = () => {
  const steps = [
    {
      stepNumber: '01',
      title: 'Visit Chatly AI',
      subtitle: 'Instant browser access with zero setup',
      icon: Globe,
      description:
        'Navigate to Chatly AI from any browser. The landing page provides immediate access to the workspace without requiring downloads, command-line installs, or upfront configuration.',
      details: [
        'Accessible on desktop, tablet, and mobile browsers',
        'Clean cyber dark theme with accessible contrast',
        'Fast initial load with instant client-side routing',
      ],
      badge: 'Zero Friction',
    },
    {
      stepNumber: '02',
      title: 'Choose Guest Mode or Create an Account',
      subtitle: 'Test immediately or sync your data',
      icon: UserCheck,
      description:
        'Chatly AI fully supports Instant Guest Mode—you can jump straight into the chat workspace without entering an email or password. When you are ready to persist conversations across devices, create a free verified account.',
      details: [
        'Instant Guest Mode: start chatting immediately without registering',
        'Registered Account: saves history, active memory facts, and files',
        'Secure password hashing & 6-digit OTP email verification',
      ],
      badge: 'Flexible Access',
    },
    {
      stepNumber: '03',
      title: 'Open a New Conversation',
      subtitle: 'Clean workspace ready for your task',
      icon: MessageSquarePlus,
      description:
        'Hit "New Conversation" or tap ⌘K on your keyboard. Each conversation runs in an isolated context container with its own message thread and custom title generation.',
      details: [
        'Global shortcut ⌘K command palette for instant actions',
        'Automatic title generation based on prompt intent',
        'Option to PIN-lock sensitive chats for local privacy',
      ],
      badge: 'Isolated Threads',
    },
    {
      stepNumber: '04',
      title: 'Choose an Available AI Model',
      subtitle: 'Match the model to your specific workload',
      icon: Cpu,
      description:
        'Click the AI engine selector in the top workspace header. Select Groq (LLaMA OSS) for ultra-fast token output, or Google Gemini 3.6 Flash for deep architectural reasoning and document synthesis.',
      details: [
        'Groq LPU: sub-second generation for quick debugging',
        'Gemini 3.6 Flash: large context window for complex logic',
        'Automated backend failover if any provider hits rate limits',
      ],
      badge: 'Multi-Engine',
    },
    {
      stepNumber: '05',
      title: 'Ask a Question or Submit Code',
      subtitle: 'Real-time token streaming with syntax highlighting',
      icon: Code2,
      description:
        'Type your technical query, error log, or architecture problem. The AI streams its response token-by-token using Server-Sent Events, complete with formatted code blocks and copy buttons.',
      details: [
        'Incremental SSE streaming eliminates waiting screens',
        'Syntax highlighting for TypeScript, Python, Go, SQL, Bash',
        'One-click clipboard copying for code snippets',
      ],
      badge: 'Real-Time SSE',
    },
    {
      stepNumber: '06',
      title: 'Attach Documents & Code Files',
      subtitle: 'Ground responses in your project materials',
      icon: UploadCloud,
      description:
        'Upload API specs, architectural diagrams, notes, or PDFs directly into the chat tray. Chatly AI extracts text content and incorporates it directly into the prompt context.',
      details: [
        'Supports PDF, markdown, JSON, and plain text notes',
        'Dynamically referenced during model generation',
        'Documents tracked in your personal Workspace Storage tab',
      ],
      badge: 'File Grounding',
    },
    {
      stepNumber: '07',
      title: 'Context Memory & History Persistence',
      subtitle: 'Never re-explain your tech stack again',
      icon: Brain,
      description:
        'As you converse, Chatly AI extracts key preferences and tech stack details into persistent memory. Your conversation history is organized by date and fully searchable in the sidebar.',
      details: [
        'Auto-extracted memory facts injected into future prompts',
        'Search past conversations in real-time by keyword',
        'Pin critical conversations for quick access anytime',
      ],
      badge: 'Long-Term Memory',
    },
  ];

  return (
    <div className="min-h-screen nexa-app-bg font-sans flex flex-col transition-colors duration-200">
      <PublicNavbar />

      <main className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto pt-8 pb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#171715] border border-[#292925] text-xs font-mono text-[#D6FF3F]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer User Journey</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F2F0EA] leading-tight">
            How Chatly AI works from prompt to persistent memory.
          </h1>

          <p className="text-sm sm:text-base text-[#A7A59D] leading-relaxed">
            Follow the complete step-by-step lifecycle of a session in Chatly AI. Discover how instant guest mode, model routing, and persistent context combine into a seamless developer workflow.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/chat"
              className="px-5 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95 shadow-[0_0_20px_rgba(214,255,63,0.2)]"
            >
              <span>Start in Guest Mode Now</span>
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

        {/* Stepper Timeline */}
        <div className="relative max-w-4xl mx-auto space-y-8 sm:space-y-12">
          {/* Vertical Connecting Line */}
          <div className="hidden sm:block absolute top-8 bottom-8 left-8 w-[2px] bg-gradient-to-b from-[#D6FF3F] via-[#292925] to-[#D6FF3F]/40 -z-0" />

          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.stepNumber}
                className="relative z-10 flex flex-col sm:flex-row items-start gap-5 sm:gap-8 group"
              >
                {/* Step Number Badge */}
                <div className="w-16 h-16 rounded-2xl bg-[#141412] border-2 border-[#292925] group-hover:border-[#D6FF3F] flex flex-col items-center justify-center shrink-0 shadow-lg transition-all group-hover:scale-105">
                  <span className="font-mono text-xs text-[#D6FF3F] font-bold">
                    STEP
                  </span>
                  <span className="font-mono text-lg font-extrabold text-[#F2F0EA]">
                    {item.stepNumber}
                  </span>
                </div>

                {/* Step Content Card */}
                <div className="flex-1 rounded-xl bg-[#111110] border border-[#292925] group-hover:border-[#3A3933] p-6 space-y-4 shadow-sm transition-all w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1D1D1A] pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-md bg-[#171715] border border-[#292925] flex items-center justify-center text-[#D6FF3F]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-heading font-bold text-[#F2F0EA]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#6F6D66] font-mono">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-[#A7A59D] bg-[#171715] border border-[#292925] px-2 py-0.5 rounded self-start sm:self-auto">
                      {item.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed">
                    {item.description}
                  </p>

                  {/* Bullet points */}
                  <div className="space-y-1.5 pt-1">
                    {item.details.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-xs text-[#F2F0EA]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D6FF3F] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guest Mode Callout Card */}
        <div className="mt-16 p-8 rounded-2xl bg-[#141412] border border-[#3A3933] max-w-4xl mx-auto space-y-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider block">
                No Registration Required to Test
              </span>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F2F0EA]">
                Try full chatbot capabilities in Instant Guest Mode
              </h3>
              <p className="text-xs sm:text-sm text-[#A7A59D] max-w-xl">
                Experience real-time AI responses, model switching, and code generation immediately. When you want cloud storage and cross-device sync, you can register in seconds.
              </p>
            </div>
            <Link
              to="/chat"
              className="px-6 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95 shrink-0"
            >
              <span>Launch Guest Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Links to Other Pages */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-[#A7A59D] font-mono">
          <Link to="/features" className="hover:text-[#D6FF3F] transition-colors">
            ← Explore All Features
          </Link>
          <span>•</span>
          <Link to="/models" className="hover:text-[#D6FF3F] transition-colors">
            Compare AI Models →
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};
