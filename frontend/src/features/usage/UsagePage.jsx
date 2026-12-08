import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UsageService } from '../../services/usageService';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { ArrowUpRight, Brain, CheckCircle2, Cpu, FileText, MessageSquare, Sparkles } from 'lucide-react';
import { SphereDotsLoader } from '../../components/common/SphereDotsLoader';

const formatBytes = (bytes) => (bytes || 0) < 1024 * 1024
  ? `${((bytes || 0) / 1024).toFixed(1)} KB`
  : (bytes || 0) < 1024 * 1024 * 1024
    ? `${((bytes || 0) / (1024 * 1024)).toFixed(1)} MB`
    : `${((bytes || 0) / (1024 * 1024 * 1024)).toFixed(1)} GB`;

const percent = (current, limit) => limit ? Math.min(Math.round(((current || 0) / limit) * 100), 100) : 0;

export const UsagePage = () => {
  const [usage, setUsage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsage = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await UsageService.summary();
      setUsage(response.data);
      setError('');
    } catch (loadError) {
      setError(loadError.message || 'Unable to load usage data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsage();
    window.addEventListener('nexa:usage-changed', loadUsage);
    return () => window.removeEventListener('nexa:usage-changed', loadUsage);
  }, [loadUsage]);

  if (isLoading && !usage) {
    return (
      <div className="p-16 flex items-center justify-center">
        <SphereDotsLoader size="md" text="Loading usage quotas..." />
      </div>
    );
  }

  if (!usage) {
    return (
      <div className="p-10 space-y-4 max-w-lg mx-auto">
        <h1 className="text-xl font-bold nexa-text-primary">Usage Statistics Unavailable</h1>
        <p className="text-xs text-rose-500">{error}</p>
        <Button variant="secondary" size="md" onClick={loadUsage}>Try again</Button>
      </div>
    );
  }

  const stats = [
    { title: 'Daily AI Messages', current: usage.dailyMessages, capLabel: `${usage.dailyMessageLimit}/day`, limit: usage.dailyMessageLimit, icon: MessageSquare },
    { title: 'Monthly Tokens', current: (usage.monthlyTokens || 0).toLocaleString(), capLabel: (usage.monthlyTokenLimit || 0).toLocaleString(), limit: usage.monthlyTokenLimit, icon: Cpu },
    { title: 'Document Storage', current: formatBytes(usage.documentStorageBytes), capLabel: formatBytes(usage.documentStorageLimitBytes), limit: usage.documentStorageLimitBytes, icon: FileText },
    { title: 'AI Memory Slots', current: `${usage.memorySlots} / ${usage.memorySlotLimit}`, capLabel: `${usage.memorySlotLimit} facts`, limit: usage.memorySlotLimit, icon: Brain },
  ];

  const values = [usage.dailyMessages, usage.monthlyTokens, usage.documentStorageBytes, usage.memorySlots];
  const limits = [usage.dailyMessageLimit, usage.monthlyTokenLimit, usage.documentStorageLimitBytes, usage.memorySlotLimit];

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8 animate-fadeIn select-none">
      <div className="p-8 rounded-3xl nexa-surface border nexa-border shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-widest font-mono">ACCOUNT TIER</span>
            <Badge variant={usage.plan === 'pro' ? 'pro' : 'default'} icon={Sparkles}>{usage.planLabel} Plan</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold nexa-text-primary">Resource Usage & Quotas</h1>
          <p className="text-xs sm:text-sm nexa-text-muted">Real-time resource utilization for your workspace account.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const p = percent(values[idx], limits[idx]);

          return (
            <div key={stat.title} className="p-6 rounded-2xl nexa-surface border nexa-border space-y-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold nexa-text-primary">{stat.title}</h3>
                    <span className="text-[10px] nexa-text-muted">Cap: {stat.capLabel}</span>
                  </div>
                </div>
                <span className="text-sm font-extrabold nexa-text-primary font-mono">{stat.current}</span>
              </div>

              <div className="space-y-1.5">
                <div className="w-full h-2 rounded-full nexa-surface-elevated overflow-hidden p-0.5 border nexa-border">
                  <div className="h-full rounded-full bg-indigo-600 transition-all duration-300" style={{ width: `${p}%` }} />
                </div>
                <div className="flex justify-between text-[10px] nexa-text-muted font-mono">
                  <span>Used: {p}%</span>
                  <span>{100 - p}% Remaining</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
