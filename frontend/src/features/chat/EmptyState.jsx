import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Terminal, Code2, ShieldAlert, Cpu, ArrowRight } from 'lucide-react';

export const EmptyState = ({ onSelectPrompt }) => {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const name = user?.name ? user.name.split(' ')[0] : '';

  const promptSuggestions = [
    {
      title: 'Debug my code',
      desc: 'Analyze memory leak or syntax exception',
      icon: Terminal,
      prompt: 'Can you help me debug and optimize this code snippet for memory efficiency?',
    },
    {
      title: 'Explain a concept',
      desc: 'Event-driven architecture & state machines',
      icon: Code2,
      prompt: 'Explain event-driven microservices architecture with a clean sequence diagram example.',
    },
    {
      title: 'Build an API',
      desc: 'REST / GraphQL endpoint with JWT rotation',
      icon: Cpu,
      prompt: 'Design a scalable Node.js TypeScript API route with rate-limiting and token auth.',
    },
    {
      title: 'Analyze a document',
      desc: 'Synthesize PDFs, specs, or code files',
      icon: ShieldAlert,
      prompt: 'Summarize key architecture trade-offs and security best practices for my project.',
    },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] p-6 max-w-xl mx-auto text-center space-y-8 animate-fadeIn select-none">
      {/* Brand & Dynamic Time Greeting */}
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#6366F1]">
          <span>✦</span>
          <span>{getGreeting()}{name ? `, ${name}` : ''}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold nexa-text-primary tracking-tight">
          Welcome to Chatly AI!
        </h1>
        <p className="text-xs sm:text-sm nexa-text-secondary max-w-md mx-auto">
          Welcome! I am Chatly AI, your intelligent assistant. How can I help you today?
        </p>
      </div>

      {/* Quick Start Launcher Buttons */}
      <div className="w-full space-y-2 text-left">
        <div className="text-[10px] font-mono font-semibold nexa-text-muted uppercase tracking-wider px-1">
          Quick Start Workflows
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {promptSuggestions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectPrompt(item.prompt)}
                className="p-3.5 rounded-lg nexa-surface border nexa-border hover:border-[#6366F1]/50 hover:bg-neutral-500/5 transition-all text-left cursor-pointer group space-y-1 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold nexa-text-primary group-hover:text-[#6366F1] transition-colors">
                    {item.title}
                  </span>
                  <Icon className="w-3.5 h-3.5 nexa-text-muted group-hover:text-[#6366F1] transition-colors shrink-0" />
                </div>
                <p className="text-[11px] nexa-text-secondary leading-relaxed line-clamp-1">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
