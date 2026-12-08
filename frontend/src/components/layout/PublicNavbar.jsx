import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowRight,
  Brain,
  Cpu,
  Layers,
  Info,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  {
    label: 'Features',
    path: '/features',
    icon: Brain,
    previewTitle: 'Technical Capabilities',
    points: [
      'Persistent memory across sessions',
      'Document uploads & grounded context',
      'Quantum Chat Lock (3-fail OTP defense)',
    ],
  },
  {
    label: 'AI Models',
    path: '/models',
    icon: Cpu,
    previewTitle: 'Supported AI Engines',
    points: [
      'Groq LLaMA for ultra-fast token output',
      'Google Gemini 3.6 Flash deep reasoning',
      'Mistral & OpenRouter fallback gateway',
    ],
  },
  {
    label: 'How It Works',
    path: '/how-it-works',
    icon: Layers,
    previewTitle: 'Streamlined Workflow',
    points: [
      'Instant access via Guest Mode or login',
      'Select model & ask technical questions',
      'Context & memory automatically saved',
    ],
  },
  {
    label: 'About',
    path: '/about',
    icon: Info,
    previewTitle: 'Platform Philosophy',
    points: [
      'Built specifically for engineering workflows',
      'Eliminates repetitive context re-explaining',
      'Privacy-first architecture & secure sessions',
    ],
  },
];

export const PublicNavbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const hoverTimeoutRef = useRef(null);

  const handleMouseEnter = (label) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setHoveredNav(label);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredNav(null);
    }, 150);
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 nexa-surface/90 border-b nexa-border backdrop-blur-md transition-colors select-none">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          title="Chatly AI Home"
        >
          <div className="w-8 h-8 rounded-lg bg-[#000000] border border-[#3A3933] flex items-center justify-center text-[#D6FF3F] font-mono text-sm font-bold transition-all group-hover:border-[#D6FF3F]/60 group-hover:shadow-[0_0_12px_rgba(214,255,63,0.3)]">
            ✦
          </div>
          <span className="font-heading font-extrabold text-base tracking-wide text-[#F2F0EA]">
            Chatly <span className="text-[#D6FF3F] font-semibold text-xs font-mono ml-0.5">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation Links with Hover Preview */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          onMouseLeave={handleMouseLeave}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            const isHovered = hoveredNav === item.label;
            const Icon = item.icon;

            return (
              <div
                key={item.path}
                className="relative py-2 px-3"
                onMouseEnter={() => handleMouseEnter(item.label)}
              >
                <Link
                  to={item.path}
                  className={`relative text-xs font-medium transition-all duration-200 py-1 px-1 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'text-[#D6FF3F] font-semibold'
                      : isHovered
                      ? 'text-[#FFFFFF]'
                      : 'text-[#A7A59D] hover:text-[#FFFFFF]'
                  }`}
                >
                  <span>{item.label}</span>

                  {/* Active Route Pill or Underline Indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-1 right-1 h-[2px] bg-[#D6FF3F] rounded-full shadow-[0_0_8px_#D6FF3F]" />
                  )}

                  {/* Hover Neon-Lime Animated Highlight Underline */}
                  {!isActive && isHovered && (
                    <span className="absolute bottom-0 left-1 right-1 h-[2px] bg-[#D6FF3F]/70 rounded-full animate-fadeIn transition-all duration-200" />
                  )}
                </Link>

                {/* Hover Preview Tooltip Card */}
                {isHovered && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-72 pointer-events-auto animate-slideUp"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="rounded-xl bg-[#141412] border border-[#3A3933] p-3.5 shadow-2xl backdrop-blur-xl space-y-2.5">
                      <div className="flex items-center justify-between border-b border-[#292925] pb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-md bg-[#1D1D1A] border border-[#292925] flex items-center justify-center text-[#D6FF3F]">
                            <Icon className="w-3 h-3" />
                          </div>
                          <span className="text-xs font-semibold text-[#F2F0EA]">
                            {item.previewTitle}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#D6FF3F]">View →</span>
                      </div>

                      <div className="space-y-1.5 text-[11px] text-[#A7A59D]">
                        {item.points.map((pt, i) => (
                          <div key={i} className="flex items-start gap-1.5 leading-snug">
                            <CheckCircle2 className="w-3 h-3 text-[#D6FF3F] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-1 text-[10px] font-mono text-[#6F6D66] flex items-center justify-between">
                        <span>Click to view page</span>
                        <span className="text-[#A7A59D]">{item.path}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Nav Actions + Auth State + Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-[#292925] bg-[#171715] text-[#A7A59D] hover:text-[#F2F0EA] hover:border-[#3A3933] transition-all cursor-pointer flex items-center justify-center active:scale-95"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#EAB308] transition-transform duration-300 hover:rotate-90" />
            ) : (
              <Moon className="w-4 h-4 text-[#D6FF3F] transition-transform duration-300" />
            )}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/chat"
                className="px-4 py-1.5 rounded-md text-xs font-semibold bg-[#D6FF3F] text-[#0B0B0A] hover:bg-[#A9CC25] transition-all flex items-center gap-1.5 active:scale-95 shadow-[0_0_15px_rgba(214,255,63,0.2)]"
              >
                <span>Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 rounded-md text-xs font-medium text-[#A7A59D] hover:text-[#F2F0EA] hover:bg-[#171715] border border-transparent transition-all"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-1.5 rounded-md text-xs font-semibold bg-[#D6FF3F] text-[#0B0B0A] hover:bg-[#A9CC25] transition-all active:scale-95 shadow-[0_0_15px_rgba(214,255,63,0.15)]"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md text-[#A7A59D] hover:text-[#F2F0EA] hover:bg-[#171715] cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#EAB308]" /> : <Moon className="w-4 h-4 text-[#D6FF3F]" />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md text-[#A7A59D] hover:text-[#F2F0EA] hover:bg-[#171715] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-[#F2F0EA]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden nexa-surface border-b nexa-border px-4 py-4 space-y-3 animate-fadeIn">
          <nav className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                    isActive
                      ? 'bg-[#1D1D1A] text-[#D6FF3F] font-semibold border border-[#D6FF3F]/30'
                      : 'text-[#A7A59D] hover:text-[#F2F0EA] hover:bg-[#171715]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#6F6D66]">{item.path}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#292925] flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                to="/chat"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-md text-xs font-semibold bg-[#D6FF3F] text-[#0B0B0A] hover:bg-[#A9CC25] flex items-center justify-center gap-2"
              >
                <span>Open Chat Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center py-2 rounded-md text-xs font-medium text-[#F2F2F2] bg-[#171715] border border-[#292925] hover:border-[#3A3933]"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center py-2 rounded-md text-xs font-semibold bg-[#D6FF3F] text-[#0B0B0A] hover:bg-[#A9CC25]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
