import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Search,
  Plus,
  MessageSquare,
  Cpu,
  Brain,
  FolderOpen,
  BarChart3,
  Settings,
  Sun,
  Moon,
  Sparkles,
  X,
  ChevronRight,
} from 'lucide-react';

export const CommandPalette = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const {
    conversations = [],
    availableModels = [],
    setSelectedModel,
    createNewChat,
    selectChat,
  } = useChat();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Global keydown listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          window.dispatchEvent(new CustomEvent('nexa:open-command-palette'));
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleToggleTheme = () => {
    toggleTheme();
    onClose();
  };


  // Build items list
  const actions = [
    {
      id: 'new_chat',
      title: 'Create New Conversation',
      category: 'Workspace',
      shortcut: 'Ctrl N',
      icon: Plus,
      run: () => {
        createNewChat();
        navigate('/chat');
      },
    },
    {
      id: 'play_intro',
      title: 'Play Opening Cinematic Intro',
      category: 'Workspace',
      shortcut: 'Ctrl I',
      icon: Sparkles,
      run: () => {
        window.dispatchEvent(new CustomEvent('nexa:play-intro'));
      },
    },
    {
      id: 'toggle_theme',
      title: 'Toggle Theme (Dark / Light)',
      category: 'Settings',
      shortcut: 'Ctrl T',
      icon: document.documentElement.dataset.theme === 'light' ? Moon : Sun,
      run: handleToggleTheme,
    },
    {
      id: 'nav_chat',
      title: 'Go to Chat Workspace',
      category: 'Navigation',
      shortcut: 'Ctrl 1',
      icon: MessageSquare,
      run: () => navigate('/chat'),
    },
    {
      id: 'nav_memory',
      title: 'Go to AI Memory',
      category: 'Navigation',
      shortcut: 'Ctrl 2',
      icon: Brain,
      run: () => navigate('/memory'),
    },
    {
      id: 'nav_files',
      title: 'Go to Documents & Files',
      category: 'Navigation',
      shortcut: 'Ctrl 3',
      icon: FolderOpen,
      run: () => navigate('/files'),
    },
    {
      id: 'nav_usage',
      title: 'Go to Usage & Quotas',
      category: 'Navigation',
      shortcut: 'Ctrl 4',
      icon: BarChart3,
      run: () => navigate('/usage'),
    },
    {
      id: 'nav_settings',
      title: 'Go to Settings',
      category: 'Navigation',
      shortcut: 'Ctrl ,',
      icon: Settings,
      run: () => navigate('/settings'),
    },
  ];

  // Model actions
  const modelActions = availableModels.map((m) => ({
    id: `model_${m.id}`,
    title: `Switch Model: ${m.name}`,
    category: 'AI Engine',
    shortcut: m.provider,
    icon: Cpu,
    run: () => {
      setSelectedModel(m.id);
    },
  }));

  // Chat conversation actions
  const chatActions = conversations.map((c) => ({
    id: `chat_${c.id}`,
    title: c.title || 'Untitled Chat',
    category: 'Conversation',
    shortcut: 'Chat',
    icon: MessageSquare,
    run: () => {
      selectChat(c.id);
      navigate('/chat');
    },
  }));

  const allItems = [...actions, ...modelActions, ...chatActions];
  const filtered = allItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item) => {
    item.run();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 select-none">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg rounded-xl nexa-surface border nexa-border nexa-modal-shadow overflow-hidden z-10 animate-slideUp">
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3 border-b nexa-border nexa-surface">
          <Search className="w-4 h-4 text-[#71717A] shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search commands or conversations..."
            className="w-full bg-transparent text-sm nexa-text-primary placeholder:text-slate-400 outline-none font-sans"
            autoFocus
          />
          <button onClick={onClose} className="p-1 rounded-md text-[#71717A] hover:nexa-text-primary cursor-pointer ml-2">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs nexa-text-muted">
              No matching commands or chats found
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;

              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3 py-2 rounded-md text-xs cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#6366F1]/10 border border-[#6366F1]/20 nexa-text-primary font-medium'
                      : 'hover:bg-neutral-500/10 nexa-text-secondary'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#6366F1]' : 'text-[#71717A]'}`} />
                    <span className="truncate">{item.title}</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[10px] text-[#71717A] uppercase font-mono tracking-wider">
                      {item.category}
                    </span>
                    {item.shortcut && (
                      <kbd className="px-1.5 py-0.5 rounded nexa-surface border nexa-border text-[10px] font-mono nexa-text-secondary">
                        {item.shortcut}
                      </kbd>
                    )}
                    <ChevronRight className="w-3.5 h-3.5 text-[#71717A]" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Keyboard Footer */}
        <div className="px-4 py-2 border-t nexa-border nexa-surface-elevated text-[10px] nexa-text-muted flex items-center justify-between">
          <div className="flex items-center gap-3 font-mono">
            <span><kbd className="px-1 py-0.5 rounded nexa-surface border nexa-border">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1 py-0.5 rounded nexa-surface border nexa-border">↵</kbd> Select</span>
            <span><kbd className="px-1 py-0.5 rounded nexa-surface border nexa-border">esc</kbd> Dismiss</span>
          </div>
          <span className="font-mono text-[#6366F1] font-semibold">✦ NEXA CLI</span>
        </div>
      </div>
    </div>
  );
};
