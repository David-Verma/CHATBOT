import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useTheme } from '../../context/ThemeContext';
import { StoragePage } from '../storage/StoragePage';
import { Button } from '../../components/common/Button';

import { Input } from '../../components/common/Input';
import { Toggle } from '../../components/common/Toggle';
import {
  User,
  Sun,
  Moon,
  Monitor,
  Brain,
  MessageSquare,
  Shield,
  Bell,
  Download,
  Check,
  HardDrive,
} from 'lucide-react';

export const SettingsPage = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('appearance');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Form states
  const [customInstructions, setCustomInstructions] = useState(
    user?.customInstructions || 'Provide clean, modular code with concise explanations.'
  );
  const { theme, themePreference, setTheme: setGlobalTheme } = useTheme();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [soundEffects, setSoundEffects] = useState(false);
  const [memoryEnabled, setMemoryEnabled] = useState(user?.memoryEnabled ?? true);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveError('');
    try {
      await updateProfile({ customInstructions, memoryEnabled, themePreference: theme });
      setSavedSuccess(true);
      showToast('Settings saved successfully', 'success');
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (error) {
      setSaveError(error.message || 'Unable to save preferences.');
      showToast('Error saving settings', 'error');
    }
  };

  const handleSelectTheme = (selectedTheme) => {
    setGlobalTheme(selectedTheme);
    showToast(`Switched theme to ${selectedTheme}`, 'info');
  };


  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Moon },
    { id: 'storage', label: 'Storage & Files', icon: HardDrive },
    { id: 'account', label: 'Account Details', icon: User },
    { id: 'chat', label: 'AI Instructions', icon: MessageSquare },
    { id: 'memory', label: 'Memory & Context', icon: Brain },
    { id: 'privacy', label: 'Privacy & Data', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6 animate-fadeIn select-none">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold nexa-text-primary tracking-tight">
          Settings & Preferences
        </h1>
        <p className="text-xs nexa-text-muted mt-0.5">
          Customize your workspace theme, storage capacity, AI behavior, and security preferences.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-5">
        {/* Left Vertical Tabs */}
        <div className="w-full md:w-52 space-y-1 shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-indigo-500/10 font-semibold border border-indigo-500/20 nexa-text-primary'
                    : 'nexa-text-muted hover:nexa-text-primary hover:bg-neutral-500/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'nexa-text-muted'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Content Panel */}
        <div className="flex-1 p-5 sm:p-6 rounded-2xl nexa-surface border nexa-border space-y-5 shadow-2xs">
          {/* STORAGE TAB */}
          {activeTab === 'storage' && <StoragePage />}

          {/* APPEARANCE TAB */}
          {activeTab === 'appearance' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold nexa-text-primary">Workspace Theme</h2>
              <p className="text-xs nexa-text-muted">
                Choose between dark mode, light mode, or system theme sync.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-1">
                {[
                  { id: 'dark', label: 'Dark Mode', icon: Moon },
                  { id: 'light', label: 'Light Mode', icon: Sun },
                  { id: 'system', label: 'System Sync', icon: Monitor },
                ].map((t) => {
                  const Icon = t.icon;
                  const isSelected = (themePreference || theme) === t.id;
                  return (
                    <div
                      key={t.id}
                      onClick={() => handleSelectTheme(t.id)}
                      className={`p-3.5 rounded-xl border text-center cursor-pointer space-y-1.5 transition-all select-none ${
                        isSelected
                          ? 'bg-indigo-500/15 border-indigo-500/30 nexa-text-primary font-semibold'
                          : 'nexa-surface-elevated nexa-border text-neutral-400 hover:nexa-text-primary'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto text-indigo-400" />
                      <div className="text-xs">{t.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ACCOUNT TAB */}
          {activeTab === 'account' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold nexa-text-primary">Account Overview</h2>
              <div className="space-y-3">
                <Input label="Full Name" value={user?.name || ''} readOnly />
                <Input label="Email Address" value={user?.email || ''} readOnly />
                <Input label="Active Plan" value={`${(user?.plan || 'Free').toUpperCase()} Tier`} readOnly />
              </div>
            </div>
          )}

          {/* CHAT & PROMPTS TAB */}
          {activeTab === 'chat' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold nexa-text-primary">Custom AI Instructions</h2>
              <p className="text-xs nexa-text-muted">
                What would you like NEXA to know about your preferences to provide better answers?
              </p>
              <textarea
                rows={4}
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                className="w-full nexa-input text-xs sm:text-sm rounded-xl border nexa-border p-3 outline-none focus:border-indigo-500"
                placeholder="e.g. I am a software engineer building distributed backend systems in Node.js..."
              />
            </div>
          )}

          {/* MEMORY TAB */}
          {activeTab === 'memory' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold nexa-text-primary">Memory & Context Controls</h2>
              <Toggle
                label="Enable Long-Term AI Memory"
                description="Allows NEXA to extract and remember key insights across conversations."
                checked={memoryEnabled}
                onChange={(val) => setMemoryEnabled(val)}
              />
            </div>
          )}

          {/* PRIVACY TAB */}
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold nexa-text-primary">Data & Privacy Controls</h2>
              <div className="space-y-3 text-xs nexa-text-secondary">
                <div className="p-3.5 rounded-xl nexa-surface-elevated border nexa-border flex items-center justify-between">
                  <div>
                    <div className="font-semibold nexa-text-primary">Export Workspace Data</div>
                    <div className="nexa-text-muted text-[11px]">Download all your chat transcripts in JSON format.</div>
                  </div>
                  <Button variant="secondary" size="sm" icon={Download} onClick={() => showToast('Exporting data package...', 'info')}>
                    Export
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold nexa-text-primary">Notification Preferences</h2>
              <div className="space-y-3">
                <Toggle
                  label="Email Product Updates & Updates"
                  checked={emailAlerts}
                  onChange={(val) => setEmailAlerts(val)}
                />
                <Toggle
                  label="Sound Effects on AI Completion"
                  checked={soundEffects}
                  onChange={(val) => setSoundEffects(val)}
                />
              </div>
            </div>
          )}

          {/* Save Button */}
          {activeTab !== 'storage' && (
            <div className="pt-3 border-t nexa-border flex items-center justify-between">
              {savedSuccess && (
                <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
                  <Check className="w-3.5 h-3.5" /> Preferences saved
                </span>
              )}
              {saveError && <span className="text-xs text-rose-500" role="alert">{saveError}</span>}
              <div className="ml-auto">
                <Button variant="primary" size="sm" onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
