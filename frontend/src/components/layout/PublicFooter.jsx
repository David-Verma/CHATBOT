import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const PublicFooter = () => {
  return (
    <footer className="border-t nexa-border nexa-surface text-xs nexa-text-secondary transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-lg bg-[#000000] border border-[#3A3933] flex items-center justify-center text-[#D6FF3F] font-mono text-xs font-bold transition-transform group-hover:scale-105">
                ✦
              </div>
              <span className="font-heading font-extrabold text-sm tracking-wide text-[#F2F0EA]">
                Chatly <span className="text-[#D6FF3F] font-semibold text-xs font-mono ml-0.5">AI</span>
              </span>
            </Link>
            <p className="text-xs text-[#6F6D66] leading-relaxed">
              Unified workspace for developer conversations with persistent memory, document grounding, and multi-model flexibility.
            </p>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#171715] border border-[#292925] text-[11px] font-mono text-[#D6FF3F]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-semibold text-[#F2F0EA] uppercase tracking-wider">
              Product
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/features" className="hover:text-[#F2F0EA] transition-colors">
                  Features & Tools
                </Link>
              </li>
              <li>
                <Link to="/models" className="hover:text-[#F2F0EA] transition-colors">
                  Supported AI Models
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#F2F0EA] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F2F0EA] transition-colors">
                  About Chatly AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Workspace Links */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-semibold text-[#F2F0EA] uppercase tracking-wider">
              Workspace
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/chat" className="hover:text-[#F2F0EA] flex items-center gap-1 transition-colors">
                  <span>Chat Console</span>
                  <ArrowUpRight className="w-3 h-3 text-[#D6FF3F]" />
                </Link>
              </li>
              <li>
                <Link to="/memory" className="hover:text-[#F2F0EA] transition-colors">
                  Context Memory Engine
                </Link>
              </li>
              <li>
                <Link to="/files" className="hover:text-[#F2F0EA] transition-colors">
                  Document Knowledge
                </Link>
              </li>
              <li>
                <Link to="/usage" className="hover:text-[#F2F0EA] transition-colors">
                  Usage & Model Quotas
                </Link>
              </li>
            </ul>
          </div>

          {/* Authentication & Security */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-semibold text-[#F2F0EA] uppercase tracking-wider">
              Access & Security
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/login" className="hover:text-[#F2F0EA] transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#F2F0EA] transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/forgot-password" className="hover:text-[#F2F0EA] transition-colors">
                  Reset Password
                </Link>
              </li>
              <li>
                <Link to="/chat" className="text-[#D6FF3F] hover:underline font-mono text-[11px]">
                  Guest Demo Mode
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-[#292925] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6F6D66]">
          <div className="flex items-center gap-2">
            <span>© 2026 Chatly AI Workspace. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span>Secured with JWT</span>
            <span>•</span>
            <span>Zero Data Brokerage</span>
            <span>•</span>
            <span className="text-[#A7A59D]">v3.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
