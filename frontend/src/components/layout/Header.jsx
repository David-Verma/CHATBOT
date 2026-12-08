import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Menu,
  ChevronDown,
  Brain,
  Check,
  Moon,
  Sun,
  Search,
  Sparkles,
  Home,
  User as UserIcon,
  LogOut,
  Sliders,
} from 'lucide-react';

export const Header = ({ onToggleSidebar, onOpenCommandPalette }) => {
  const { availableModels = [], selectedModel, setSelectedModel, memories = [] } = useChat();
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const { theme, toggleTheme: globalToggleTheme } = useTheme();
  const navigate = useNavigate();

  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const currentModelObj = availableModels.find((m) => m.id === selectedModel) || availableModels[0] || {
    id: selectedModel,
    name: selectedModel,
    desc: 'Selected model',
  };

  const toggleTheme = async () => {
    globalToggleTheme();
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    try {
      if (user) await updateProfile({ themePreference: nextTheme });
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setIsUserMenuOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className="h-12 border-b nexa-border nexa-surface px-3 sm:px-4 lg:px-6 flex items-center justify-between sticky top-0 z-30 select-none backdrop-blur-md">
      {/* Left: Mobile Toggle, Home link & Model Switcher */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 rounded-md nexa-text-secondary hover:nexa-text-primary hover:nexa-surface-elevated lg:hidden cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Back to Home Button */}
        <Link
          to="/"
          className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md text-xs font-medium text-[#A7A59D] hover:text-[#F2F0EA] hover:bg-white/5 border border-[#292925] hover:border-[#3A3933] transition-colors"
          title="Return to Chatly AI Home"
        >
          <Home className="w-3.5 h-3.5 text-[#D6FF3F]" />
          <span className="hidden sm:inline font-mono text-[11px]">Home</span>
        </Link>

        {/* Integrated Model Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsModelDropdownOpen(!isModelDropdownOpen)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-md nexa-input border nexa-border text-xs font-medium hover:border-accent/40 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span className="truncate max-w-[130px] sm:max-w-[200px] nexa-text-primary font-semibold">
              {currentModelObj.name}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
            <ChevronDown className="w-3 h-3 nexa-text-secondary" />
          </button>

          {isModelDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsModelDropdownOpen(false)}
              />
              <div className="absolute left-0 mt-1.5 w-64 rounded-lg nexa-surface border nexa-border nexa-modal-shadow p-1.5 z-50 space-y-0.5 animate-slideUp">
                <div className="px-2.5 py-1 text-[10px] font-mono font-semibold nexa-text-secondary uppercase tracking-wider">
                  AI ENGINE
                </div>
                {availableModels.map((model) => {
                  const isSelected = model.id === selectedModel;
                  return (
                    <div
                      key={model.id}
                      onClick={() => {
                        setSelectedModel(model.id);
                        setIsModelDropdownOpen(false);
                      }}
                      className={`p-2 rounded-md text-xs cursor-pointer flex items-center justify-between transition-colors select-none ${
                        isSelected
                          ? 'bg-accent/15 nexa-text-primary font-medium border border-accent/30'
                          : 'hover:nexa-surface-elevated nexa-text-secondary hover:nexa-text-primary'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0 pr-2">
                        <div className="font-medium flex items-center gap-1.5 truncate">
                          {model.name}
                        </div>
                        {model.desc && (
                          <div className="text-[10px] nexa-text-muted truncate font-mono">{model.desc}</div>
                        )}
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-accent shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Memory status indicator pill */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full nexa-surface-elevated border nexa-border text-[10px] font-mono nexa-text-secondary">
          <Brain className="w-3 h-3 text-accent" />
          <span>{memories.length} Memories</span>
        </div>
      </div>

      {/* Right Actions: Command Palette, Theme Toggle & Authentication Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenCommandPalette}
          className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md nexa-input border nexa-border text-xs nexa-text-secondary hover:nexa-text-primary transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span>Command Palette</span>
          <kbd className="px-1.5 py-0.2 rounded bg-black/10 dark:bg-white/10 text-[10px] font-mono nexa-text-primary">⌘K</kbd>
        </button>

        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="p-1.5 rounded-md border nexa-border nexa-input nexa-text-secondary hover:nexa-text-primary transition-colors cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4 text-[#6366F1]" />}
        </button>

        {/* Auth State in Header: Guest vs Logged In */}
        {!isAuthenticated ? (
          <div className="flex items-center gap-1.5 sm:gap-2 ml-1">
            <Link
              to="/login"
              className="px-2.5 py-1 rounded-md text-xs font-medium text-[#A7A59D] hover:text-[#F2F0EA] hover:bg-white/5 border border-[#292925] transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-2.5 sm:px-3 py-1 rounded-md text-xs font-semibold bg-[#D6FF3F] text-[#0B0B0A] hover:bg-[#A9CC25] transition-colors"
            >
              Register
            </Link>
          </div>
        ) : (
          <div className="relative ml-1">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-1.5 px-2 py-1 rounded-md border border-[#292925] hover:border-[#3A3933] bg-[#171715] text-xs transition-colors cursor-pointer"
            >
              <span className="w-5 h-5 rounded-full bg-[#D6FF3F]/20 text-[#D6FF3F] font-mono font-bold text-[10px] flex items-center justify-center">
                {(user?.name || 'U').charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[80px] sm:max-w-[120px] truncate text-xs font-medium text-[#F2F0EA] hidden sm:inline">
                {user?.name || 'Account'}
              </span>
              <ChevronDown className="w-3 h-3 text-[#A7A59D]" />
            </button>

            {isUserMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                <div className="absolute right-0 mt-1.5 w-48 rounded-lg bg-[#111113] border border-[#27272A] nexa-modal-shadow p-1 z-50 space-y-0.5 animate-slideUp">
                  <div className="px-2.5 py-1.5 border-b border-[#27272A] mb-1">
                    <div className="text-xs font-semibold text-[#F4F4F5] truncate">{user?.name}</div>
                    <div className="text-[10px] text-[#71717A] truncate font-mono">{user?.email}</div>
                  </div>
                  <Link
                    to="/settings"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#18181B] transition-colors"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Settings</span>
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#18181B] transition-colors"
                  >
                    <UserIcon className="w-3.5 h-3.5" />
                    <span>Profile</span>
                  </Link>
                  <div className="pt-0.5 border-t border-[#27272A]">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-[#F43F5E] hover:bg-[#F43F5E]/10 transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

