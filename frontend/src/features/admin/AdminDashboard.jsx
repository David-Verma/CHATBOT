import React, { useState } from 'react';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Avatar } from '../../components/common/Avatar';
import { useToast } from '../../context/ToastContext';
import {
  Users,
  CreditCard,
  MessageSquare,
  TrendingUp,
  ShieldCheck,
  Search,
  CheckCircle2,
  XCircle,
  DollarSign,
} from 'lucide-react';

const INITIAL_USERS = [
  {
    id: 'usr_1',
    name: 'Workspace Administrator',
    email: 'user@example.com',
    plan: 'pro',
    status: 'active',
    role: 'admin',
    joined: '2026-01-10',
    tokensUsed: '1,420,000',
  },
  {
    id: 'usr_2',
    name: 'Sarah Chen',
    email: 'sarah.chen@techcorp.io',
    plan: 'business',
    status: 'active',
    role: 'user',
    joined: '2026-01-18',
    tokensUsed: '5,890,000',
  },
  {
    id: 'usr_3',
    name: 'Marcus Brody',
    email: 'marcus@mit.edu',
    plan: 'free',
    status: 'active',
    role: 'user',
    joined: '2026-02-01',
    tokensUsed: '84,000',
  },
  {
    id: 'usr_4',
    name: 'Elena Rostova',
    email: 'elena@crypto-labs.net',
    plan: 'pro',
    status: 'suspended',
    role: 'user',
    joined: '2026-02-12',
    tokensUsed: '340,000',
  },
  {
    id: 'usr_5',
    name: 'Devon Miles',
    email: 'devon@startup.dev',
    plan: 'pro',
    status: 'active',
    role: 'user',
    joined: '2026-02-24',
    tokensUsed: '980,000',
  },
];

export const AdminDashboard = () => {
  const [usersList, setUsersList] = useState(INITIAL_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const { showToast } = useToast();

  const stats = [
    { title: 'Registered Users', value: '14,820', change: '+12.4%', icon: Users },
    { title: 'Monthly Revenue', value: '$28,450', change: '+18.2%', icon: DollarSign },
    { title: 'Active Pro Accounts', value: '1,420', change: '+8.6%', icon: CreditCard },
    { title: 'Messages Processed', value: '3,842,000', change: '+24.1%', icon: MessageSquare },
  ];

  const handleToggleStatus = (userId, userName, currentStatus) => {
    const nextStatus = currentStatus === 'active' ? 'suspended' : 'active';
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
    );
    showToast(`${userName} status changed to ${nextStatus}`, 'info');
  };

  const handleToggleRole = (userId, userName, currentRole) => {
    const nextRole = currentRole === 'admin' ? 'user' : 'admin';
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: nextRole } : u))
    );
    showToast(`${userName} role changed to ${nextRole}`, 'info');
  };

  const filteredUsers = usersList.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlan = filterPlan === 'all' || u.plan === filterPlan;
    return matchesSearch && matchesPlan;
  });

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8 animate-fadeIn select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold nexa-text-primary tracking-tight">
              Platform Administration
            </h1>
            <Badge variant="cyan" icon={ShieldCheck}>
              Live Telemetry
            </Badge>
          </div>
          <p className="text-xs sm:text-sm nexa-text-muted mt-1">
            Global user growth, token volumes, revenue health, and user account management.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono text-emerald-400 font-semibold">
            All AI Gateways Operational
          </span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl nexa-surface border nexa-border space-y-3 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs nexa-text-muted font-medium">{s.title}</span>
                <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-black nexa-text-primary font-mono">{s.value}</span>
                <span className="text-xs font-semibold text-emerald-500 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> {s.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Model Distribution */}
      <div className="p-6 rounded-3xl nexa-surface border nexa-border space-y-4 shadow-2xs">
        <h3 className="text-base font-bold nexa-text-primary">AI Provider Infrastructure Usage</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-1">
          {[
            { name: 'Groq (LLaMA / OSS)', pct: 45 },
            { name: 'Gemini 3.6 Flash & Pro', pct: 32 },
            { name: 'Mistral AI', pct: 15 },
            { name: 'OpenRouter', pct: 8 },
          ].map((m, i) => (
            <div key={i} className="p-3.5 rounded-xl nexa-surface-elevated border nexa-border space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="nexa-text-secondary truncate">{m.name}</span>
                <span className="nexa-text-primary font-mono">{m.pct}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full nexa-surface overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${m.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User Directory */}
      <div className="p-6 rounded-3xl nexa-surface border nexa-border space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold nexa-text-primary">Registered Users Directory</h3>
            <p className="text-xs nexa-text-muted">Search and moderate user accounts across all subscription tiers.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-60">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 nexa-text-muted" />
              <input
                type="text"
                placeholder="Search user or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full nexa-surface text-xs nexa-text-primary placeholder:text-neutral-500 rounded-xl pl-8 pr-3 py-1.5 border nexa-border focus:outline-none focus:border-indigo-500"
              />
            </div>

            <select
              value={filterPlan}
              onChange={(e) => setFilterPlan(e.target.value)}
              className="nexa-surface text-xs nexa-text-secondary rounded-xl px-3 py-1.5 border nexa-border focus:outline-none"
            >
              <option value="all">All Plans</option>
              <option value="free">Free</option>
              <option value="pro">Pro</option>
              <option value="business">Business</option>
            </select>
          </div>
        </div>

        {/* Directory Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs nexa-text-secondary">
            <thead className="nexa-surface-elevated text-[11px] uppercase tracking-wider nexa-text-muted border-b nexa-border">
              <tr>
                <th className="py-3.5 px-4">User</th>
                <th className="py-3.5 px-4">Plan Tier</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 font-mono">Tokens Used</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y nexa-border">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-neutral-500/5 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} size="sm" />
                      <div>
                        <div className="font-semibold nexa-text-primary">{u.name}</div>
                        <div className="text-[11px] nexa-text-muted font-mono">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase nexa-badge font-mono">
                      {u.plan}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleRole(u.id, u.name, u.role)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                        u.role === 'admin'
                          ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                          : 'nexa-surface border nexa-border nexa-text-muted'
                      }`}
                    >
                      {u.role.toUpperCase()}
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    {u.status === 'active' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-medium text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-500 font-medium text-[11px]">
                        <XCircle className="w-3.5 h-3.5 text-rose-500" /> Suspended
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono nexa-text-secondary">
                    {u.tokensUsed}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Button
                      variant={u.status === 'active' ? 'danger' : 'secondary'}
                      size="sm"
                      onClick={() => handleToggleStatus(u.id, u.name, u.status)}
                    >
                      {u.status === 'active' ? 'Suspend' : 'Reactivate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
