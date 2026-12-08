import React from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { PublicFooter } from '../../components/layout/PublicFooter';
import {
  Cpu,
  Zap,
  Sparkles,
  Shield,
  Layers,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Sliders,
  ExternalLink,
  Terminal,
} from 'lucide-react';

export const ModelsPage = () => {
  const models = [
    {
      id: 'groq',
      provider: 'Groq',
      name: 'Groq (LLaMA / OSS)',
      modelKey: 'openai/gpt-oss-20b',
      badge: 'Ultra Fast',
      badgeColor: 'text-[#D6FF3F] bg-[#D6FF3F]/10 border-[#D6FF3F]/30',
      description:
        'Powered by Groq LPUs (Language Processing Units). Engineered for near-instant token generation with ultra-low first-token latency.',
      strengths: [
        'Sub-second response initiation',
        'Rapid syntax check & debugging iterations',
        'Open-weights transparency & efficiency',
      ],
      idealFor: 'Quick code snippets, live conversational back-and-forth, command-line query generation.',
      latencyProfile: '< 350ms first token',
      contextProfile: 'Optimized for high-speed conversational context',
      fallbackPriority: '1st in chain (Preferred speed tier)',
    },
    {
      id: 'gemini',
      provider: 'Google DeepMind',
      name: 'Gemini 3.6 Flash',
      modelKey: 'gemini-3.6-flash',
      badge: 'Deep Reasoning',
      badgeColor: 'text-[#60A5FA] bg-[#60A5FA]/10 border-[#60A5FA]/30',
      description:
        'Google DeepMind multimodal reasoning model. Combines strong coding logic with expansive context processing for documents and technical architectures.',
      strengths: [
        'Deep architectural reasoning & trade-off analysis',
        'Extensive context window for uploaded notes & docs',
        'Strong markdown formatting & structured JSON output',
      ],
      idealFor: 'Full stack system design, multi-file code reviews, document synthesis, and nuanced debugging.',
      latencyProfile: 'Fast & consistent token stream',
      contextProfile: 'Large context capacity for long technical docs',
      fallbackPriority: '2nd in chain (Primary reasoning engine)',
    },
    {
      id: 'mistral',
      provider: 'Mistral AI',
      name: 'Mistral AI',
      modelKey: 'mistral-small-latest',
      badge: 'High Precision',
      badgeColor: 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/30',
      description:
        'European frontier open-weight reasoning model. Highly optimized for concise, accurate answers without conversational fluff.',
      strengths: [
        'Concise, high-density explanations',
        'Precise logic and mathematical reasoning',
        'Multilingual code documentation comprehension',
      ],
      idealFor: 'Concise bug identification, algorithm optimization, and clean functional programming solutions.',
      latencyProfile: 'Balanced speed and precision',
      contextProfile: 'Targeted technical reasoning context',
      fallbackPriority: '3rd in chain (Precision fallback)',
    },
    {
      id: 'openrouter',
      provider: 'OpenRouter Gateway',
      name: 'OpenRouter Multi-Model',
      modelKey: 'meta-llama/llama-3.3-70b-instruct:free',
      badge: 'Cloud Gateway',
      badgeColor: 'text-[#A78BFA] bg-[#A78BFA]/10 border-[#A78BFA]/30',
      description:
        'Aggregated cloud infrastructure gateway providing resilient access to open models with automatic server-side failover routing.',
      strengths: [
        'Resilient multi-endpoint availability',
        'Continuous uptime failover support',
        'Community & open-weight model coverage',
      ],
      idealFor: 'High-availability fallback when primary upstream providers encounter regional throttling.',
      latencyProfile: 'Gateway cloud latency',
      contextProfile: 'Broad conversational context',
      fallbackPriority: '4th in chain (Resilience guarantee)',
    },
  ];

  return (
    <div className="min-h-screen nexa-app-bg font-sans flex flex-col transition-colors duration-200">
      <PublicNavbar />

      <main className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto pt-8 pb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#171715] border border-[#292925] text-xs font-mono text-[#D6FF3F]">
            <Cpu className="w-3.5 h-3.5" />
            <span>AI Architecture & Model Selection</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-[#F2F0EA] leading-tight">
            Switch models freely. Never get locked in.
          </h1>

          <p className="text-sm sm:text-base text-[#A7A59D] leading-relaxed">
            Different technical tasks require different tradeoffs. Chatly AI connects to top inference engines and allows you to switch with one click right inside your conversation workspace.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/chat"
              className="px-5 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95 shadow-[0_0_20px_rgba(214,255,63,0.2)]"
            >
              <span>Test Models in Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/features"
              className="px-5 py-2.5 rounded-md bg-[#171715] hover:bg-[#1D1D1A] text-[#F2F0EA] border border-[#292925] hover:border-[#3A3933] font-medium text-xs sm:text-sm transition-all"
            >
              View Full Features
            </Link>
          </div>
        </div>

        {/* How Model Selection Works in the Workspace */}
        <div className="mb-14 rounded-xl bg-[#111110] border border-[#3A3933] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#292925] pb-4">
            <div>
              <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider block">
                Workspace Guide
              </span>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F2F0EA]">
                How to select models inside Chatly AI
              </h2>
            </div>
            <span className="text-xs font-mono text-[#A7A59D] px-2.5 py-1 rounded bg-[#171715] border border-[#292925] self-start sm:self-auto">
              Dynamic Provider Router
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-[#A7A59D]">
            <div className="space-y-2 p-4 rounded-lg bg-[#171715] border border-[#292925]">
              <div className="font-mono text-[#D6FF3F] text-xs font-bold">Step 1 — Open the Selector</div>
              <p className="leading-relaxed">
                Click the model switcher button located in the top header bar of your chat workspace (showing the current model with a green status indicator).
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-lg bg-[#171715] border border-[#292925]">
              <div className="font-mono text-[#D6FF3F] text-xs font-bold">Step 2 — Pick Your Engine</div>
              <p className="leading-relaxed">
                Select between Groq (high-speed inference), Gemini 3.6 Flash (deep reasoning), Mistral, or OpenRouter based on your current technical problem.
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-lg bg-[#171715] border border-[#292925]">
              <div className="font-mono text-[#D6FF3F] text-xs font-bold">Step 3 — Automatic Failover</div>
              <p className="leading-relaxed">
                If an upstream provider experiences a rate limit (HTTP 429) or transient delay, our backend automatically falls back down the chain with zero prompt loss.
              </p>
            </div>
          </div>
        </div>

        {/* Supported Models Cards */}
        <div className="space-y-6 mb-16">
          <div className="text-left space-y-1">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              Supported Engines
            </span>
            <h2 className="text-2xl font-heading font-bold text-[#F2F0EA]">
              Actively Configured AI Providers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {models.map((m) => (
              <div
                key={m.id}
                className="rounded-xl bg-[#111110] border border-[#292925] hover:border-[#3A3933] p-6 flex flex-col justify-between space-y-5 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#6F6D66] uppercase tracking-wider">
                        {m.provider}
                      </span>
                      <h3 className="text-lg font-heading font-bold text-[#F2F0EA]">
                        {m.name}
                      </h3>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${m.badgeColor}`}>
                      {m.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed">
                    {m.description}
                  </p>

                  {/* Strengths */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-mono text-[#6F6D66] uppercase tracking-wider">
                      Key Strengths
                    </span>
                    <div className="space-y-1">
                      {m.strengths.map((str, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-[#F2F0EA]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D6FF3F] shrink-0 mt-0.5" />
                          <span>{str}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ideal For */}
                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-mono text-[#6F6D66] uppercase tracking-wider">
                      Optimal Use Case
                    </span>
                    <p className="text-xs text-[#A7A59D]">{m.idealFor}</p>
                  </div>
                </div>

                {/* Specs Box */}
                <div className="pt-3 border-t border-[#1D1D1A] grid grid-cols-2 gap-2 text-[11px] font-mono">
                  <div className="p-2 rounded bg-[#0B0B0A] border border-[#292925]">
                    <span className="text-[#6F6D66] block text-[10px]">Latency Profile</span>
                    <span className="text-[#F2F0EA] font-semibold">{m.latencyProfile}</span>
                  </div>
                  <div className="p-2 rounded bg-[#0B0B0A] border border-[#292925]">
                    <span className="text-[#6F6D66] block text-[10px]">Failover Chain</span>
                    <span className="text-[#D6FF3F]">{m.fallbackPriority}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Comparison Table */}
        <div className="rounded-xl bg-[#111110] border border-[#292925] p-6 sm:p-8 space-y-6">
          <div className="space-y-1 text-left">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              Architecture Matrix
            </span>
            <h3 className="text-xl font-heading font-bold text-[#F2F0EA]">
              Engine Comparison Matrix
            </h3>
            <p className="text-xs sm:text-sm text-[#A7A59D]">
              Verified parameters based on active backend adapters and server configurations.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-[#292925] text-[#6F6D66]">
                  <th className="py-3 px-4 font-semibold">ENGINE / MODEL</th>
                  <th className="py-3 px-4 font-semibold">SPEED / LATENCY</th>
                  <th className="py-3 px-4 font-semibold">PRIMARY FOCUS</th>
                  <th className="py-3 px-4 font-semibold">SERVER FALLBACK TIER</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D1D1A]">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#F2F0EA]">
                    Groq (LLaMA / OSS)
                  </td>
                  <td className="py-3.5 px-4 text-[#D6FF3F]">Ultra Fast (LPU)</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">Quick code syntax & command generation</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">Tier 1 (Default Preferred)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#F2F0EA]">
                    Gemini 3.6 Flash
                  </td>
                  <td className="py-3.5 px-4 text-[#60A5FA]">Fast Multimodal</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">Large document context & system reasoning</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">Tier 2 (Primary Reasoning)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#F2F0EA]">
                    Mistral AI
                  </td>
                  <td className="py-3.5 px-4 text-[#F59E0B]">Balanced High Speed</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">High-density math, logic & concise code</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">Tier 3 (Precision Engine)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#F2F0EA]">
                    OpenRouter Gateway
                  </td>
                  <td className="py-3.5 px-4 text-[#A78BFA]">Cloud Aggregator</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">Resilient fallback & uptime protection</td>
                  <td className="py-3.5 px-4 text-[#A7A59D]">Tier 4 (Guaranteed Backup)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="mt-14 p-8 rounded-2xl bg-[#171715] border border-[#3A3933] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F2F0EA]">
              Test model switching in real time
            </h3>
            <p className="text-xs sm:text-sm text-[#A7A59D]">
              Open the chat console and swap engines mid-session with full streaming output.
            </p>
          </div>
          <Link
            to="/chat"
            className="px-6 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95 shrink-0"
          >
            <span>Open Chat & Select Model</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};
