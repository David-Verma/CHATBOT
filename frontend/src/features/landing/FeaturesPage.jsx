import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { PublicFooter } from '../../components/layout/PublicFooter';
import {
  Brain,
  FileText,
  Cpu,
  ShieldCheck,
  Search,
  Code2,
  Lock,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Sparkles,
  Zap,
  FolderOpen,
} from 'lucide-react';
import { ChatVaultShowcase } from './ChatVaultShowcase';

export const FeaturesPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const features = [
    {
      id: 'chat-interface',
      category: 'chat',
      title: 'Real-Time Streaming Chat Interface',
      tag: 'Core System',
      icon: Zap,
      status: 'Implemented',
      whatItDoes:
        'Streams AI responses token-by-token using Server-Sent Events (SSE). Formats technical prose, markdown lists, math equations, and code blocks with syntax highlighting as they generate.',
      whyItIsUseful:
        'Eliminates blank waiting screens. You can start reading code or explanations the second generation begins, significantly speeding up development troubleshooting.',
      preview: {
        type: 'stream',
        title: 'SSE Stream Active',
        content: 'const stream = new EventSource("/api/v1/chats/:id/stream");\n// Token chunks rendered incrementally without full re-render',
      },
    },
    {
      id: 'memory-engine',
      category: 'context',
      title: 'Persistent Long-Term Memory',
      tag: 'Context Engine',
      icon: Brain,
      status: 'Implemented',
      whatItDoes:
        'Automatically extracts and retains key technical preferences, project tech stacks, preferred frameworks, and architectural decisions across sessions in an isolated MongoDB Memory collection.',
      whyItIsUseful:
        'You never have to re-explain "I use TypeScript with Tailwind and Vite" in every new chat. The assistant already knows your conventions.',
      preview: {
        type: 'memory',
        title: 'Memory Context Injection',
        content: 'Active Contexts:\n• stack: React 18, Vite, TailwindCSS\n• database: MongoDB Atlas\n• architecture: Layered Controller/Service',
      },
    },
    {
      id: 'documents',
      category: 'files',
      title: 'Document & File Context Grounding',
      tag: 'File Intelligence',
      icon: FileText,
      status: 'Implemented',
      whatItDoes:
        'Upload technical PDFs, architecture notes, and code documents directly into your workspace. Files are extracted and dynamically referenced during prompt synthesis.',
      whyItIsUseful:
        'Allows the AI to answer questions directly grounded in your project specifications, API schema documentation, or server logs with verifiable references.',
      preview: {
        type: 'file',
        title: 'Uploaded Knowledge Context',
        content: 'api_spec_v2.json (142 KB) — Extracted & Grounded\nSystem ready to query internal endpoint structures.',
      },
    },
    {
      id: 'models',
      category: 'ai',
      title: 'Multi-Model Selection & Provider Routing',
      tag: 'Multi-Engine',
      icon: Cpu,
      status: 'Implemented',
      whatItDoes:
        'Switch seamlessly between Groq (LLaMA OSS), Google Gemini 3.6 Flash, Mistral AI, and OpenRouter cloud gateways from a single dropdown in your chat header.',
      whyItIsUseful:
        'Use Groq when you want sub-second token velocity for routine syntax checks; switch to Gemini 3.6 Flash when you need deep reasoning across lengthy context.',
      preview: {
        type: 'model',
        title: 'Active Engine Switcher',
        content: 'Provider Chain: Groq (LPU) ➔ Gemini 3.6 Flash ➔ Mistral ➔ OpenRouter',
      },
    },
    {
      id: 'code-assistance',
      category: 'code',
      title: 'Developer Code Assistance & Formatting',
      tag: 'Code Assistant',
      icon: Code2,
      status: 'Implemented',
      whatItDoes:
        'Renders fenced code blocks with language detection, line borders, and one-click clipboard copying. Prompts are formatted for clean, production-grade output.',
      whyItIsUseful:
        'Prevents broken indentation or unreadable code snippets. You can copy solutions straight into your IDE with one click.',
      preview: {
        type: 'code',
        title: 'Syntax Rendering',
        content: '```typescript\ninterface ChatMessage {\n  id: string;\n  role: "user" | "assistant";\n  tokens: number;\n}\n```',
      },
    },
    {
      id: 'security-lock',
      category: 'security',
      title: 'Quantum Chat Lock & 3-Fail OTP Defense',
      tag: 'Zero-Knowledge Vault',
      icon: Lock,
      status: 'Implemented',
      whatItDoes:
        'Locks sensitive conversations behind hardware-style 4-digit PINs with Zero-Knowledge message cloaking. If 3 failed PIN attempts occur, the system engages an automated security lockdown requiring a 6-digit verification OTP sent directly to your registered email to recover access.',
      whyItIsUseful:
        'Prevents brute-force shoulder-surfing and unauthorized snooping. Even if someone tries to guess your PIN, after 3 tries they are locked out and only you with access to your email can unlock the chat.',
      preview: {
        type: 'security',
        title: 'Encrypted Conversation Lock',
        content: '🔒 Quantum Chat Lock: SHA-256 Vault Active\n• Breach Defense: 3 Failed Attempts ➔ Auto OTP Lockdown\n• Recovery: Instant 6-Digit Email Verification',
      },
    },
    {
      id: 'search-history',
      category: 'productivity',
      title: 'Search, Pinned Chats & Workspace History',
      tag: 'Organization',
      icon: Search,
      status: 'Implemented',
      whatItDoes:
        'Full conversation sidebar with instant real-time title search, date-based groupings (Today, Yesterday, 7 Days, Older), and pinning for critical conversations.',
      whyItIsUseful:
        'Find that complex regex or Docker config you asked about last week in under 3 seconds without infinite scrolling.',
      preview: {
        type: 'search',
        title: 'Sidebar Quick Filter',
        content: 'Query: "jwt refresh"\n✓ Found 2 conversations with matching context',
      },
    },
    {
      id: 'resilient-fallback',
      category: 'ai',
      title: 'Automatic Provider Failover & Recovery',
      tag: 'Reliability',
      icon: RefreshCw,
      status: 'Implemented',
      whatItDoes:
        'The backend provider manager automatically senses transient upstream rate limits or outages and retries the prompt against the next available configured provider without dropping your session.',
      whyItIsUseful:
        'Guarantees uptime. If an external AI API has a momentary 429 rate limit or outage, your question still gets answered automatically.',
      preview: {
        type: 'resilience',
        title: 'Zero-Drop Failover',
        content: '[AI Provider Fallback] groq 429 detected ➔ Failover to gemini-3.6-flash succeeded.',
      },
    },
  ];

  const filteredFeatures =
    activeTab === 'all'
      ? features
      : features.filter((f) => f.category === activeTab);

  return (
    <div className="min-h-screen nexa-app-bg font-sans flex flex-col transition-colors duration-200">
      <PublicNavbar />

      <main className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto pt-8 pb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#171715] border border-[#292925] text-xs font-mono text-[#D6FF3F]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer-First Platform Features</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F2F0EA] leading-tight">
            Features engineered for serious technical work.
          </h1>

          <p className="text-sm sm:text-base text-[#A7A59D] leading-relaxed">
            Chatly AI avoids generic chat gimmicks. Every feature in our workspace is designed to preserve your project context, accelerate coding, and protect sensitive conversations.
          </p>

          {/* Quick CTA banner */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/chat"
              className="px-5 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95 shadow-[0_0_20px_rgba(214,255,63,0.2)]"
            >
              <span>Try the Chatbot (Guest Mode)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/models"
              className="px-5 py-2.5 rounded-md bg-[#171715] hover:bg-[#1D1D1A] text-[#F2F0EA] border border-[#292925] hover:border-[#3A3933] font-medium text-xs sm:text-sm transition-all"
            >
              Explore Supported AI Models
            </Link>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 pb-4 border-b border-[#292925]">
          {[
            { id: 'all', label: 'All Capabilities' },
            { id: 'chat', label: 'Streaming Chat' },
            { id: 'context', label: 'Persistent Memory' },
            { id: 'files', label: 'Document Uploads' },
            { id: 'ai', label: 'Multi-Model & Fallback' },
            { id: 'code', label: 'Code Assistance' },
            { id: 'security', label: 'PIN Privacy Lock' },
            { id: 'productivity', label: 'History & Search' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#D6FF3F] text-[#0B0B0A] font-semibold shadow-sm'
                  : 'bg-[#171715] text-[#A7A59D] hover:text-[#F2F0EA] border border-[#292925]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredFeatures.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#111110] border border-[#292925] hover:border-[#3A3933] p-6 flex flex-col justify-between space-y-5 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] group"
              >
                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-[#171715] border border-[#3A3933] flex items-center justify-center text-[#D6FF3F] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-medium text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        {item.status}
                      </span>
                      <span className="text-[10px] font-mono text-[#A7A59D] bg-[#171715] border border-[#292925] px-2 py-0.5 rounded">
                        {item.tag}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-heading font-bold text-[#F2F0EA]">
                    {item.title}
                  </h3>

                  {/* What it does */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#D6FF3F] block">
                      What it does
                    </span>
                    <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed">
                      {item.whatItDoes}
                    </p>
                  </div>

                  {/* Why it is useful */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#F2F0EA] block">
                      Why it matters
                    </span>
                    <p className="text-xs sm:text-sm text-[#6F6D66] leading-relaxed">
                      {item.whyItIsUseful}
                    </p>
                  </div>
                </div>

                {/* Visual / Code Demo Box */}
                <div className="rounded-lg bg-[#0B0B0A] border border-[#292925] p-3 font-mono text-xs text-[#A7A59D] space-y-1.5 overflow-x-auto">
                  <div className="flex items-center justify-between text-[10px] text-[#6F6D66] border-b border-[#1D1D1A] pb-1">
                    <span className="flex items-center gap-1.5 text-[#D6FF3F]">
                      <Terminal className="w-3 h-3" />
                      {item.preview.title}
                    </span>
                    <span>LIVE SPEC</span>
                  </div>
                  <pre className="text-[11px] text-[#D6FF3F]/90 leading-tight whitespace-pre-wrap">
                    {item.preview.content}
                  </pre>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Chat Vault Video-Style Showcase */}
        <ChatVaultShowcase />

        {/* Bottom CTA Block */}
        <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-b from-[#171715] to-[#111110] border border-[#3A3933] text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F2F0EA]">
            Ready to test these features in your browser?
          </h2>
          <p className="text-xs sm:text-sm text-[#A7A59D] max-w-xl mx-auto">
            You can launch Chatly AI right now in instant Guest Mode with full model streaming, memory exploration, and code assistance.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/chat"
              className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Launch Chatbot Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/how-it-works"
              className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#1D1D1A] hover:bg-[#252522] text-[#F2F0EA] border border-[#292925] font-medium text-xs sm:text-sm transition-all"
            >
              See How It Works Step-by-Step
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};
