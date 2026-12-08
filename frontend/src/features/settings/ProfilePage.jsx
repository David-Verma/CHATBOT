import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Avatar } from '../../components/common/Avatar';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import {
  User,
  Mail,
  Phone,
  Lock,
  Trash2,
  KeyRound,
  ShieldAlert,
  Sparkles,
  Check,
  Calendar,
  Shield,
} from 'lucide-react';

export const ProfilePage = () => {
  const { user, updateProfile, logout } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaveError('');
    setIsSaving(true);
    try {
      await updateProfile({ name: name.trim(), phone: phone.trim() });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch (err) {
      setSaveError(err.message || 'Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const formattedJoinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Active Account';

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6 animate-fadeIn select-none">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight nexa-text-primary">
          Account Profile
        </h1>
        <p className="text-xs nexa-text-muted mt-0.5">
          View your real account credentials, subscription plan, and security settings.
        </p>
      </div>

      {/* Avatar & Header Card */}
      <div className="p-5 sm:p-6 rounded-2xl nexa-surface border nexa-border flex flex-col sm:flex-row items-center gap-5">
        <div className="relative">
          <Avatar name={user?.name || 'User'} size="lg" />
        </div>

        <div className="space-y-1.5 text-center sm:text-left flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h2 className="text-lg font-bold">{user?.name || 'User'}</h2>
            <Badge variant="pro" icon={Sparkles}>
              {(user?.plan || 'FREE').toUpperCase()} Tier
            </Badge>
            {user?.role === 'admin' && (
              <Badge variant="cyan">Administrator</Badge>
            )}
          </div>
          <p className="text-xs text-slate-400 font-mono">{user?.email || 'user@example.com'}</p>
          <div className="flex items-center justify-center sm:justify-start gap-3 pt-1 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> Joined {formattedJoinDate}
            </span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-400" /> Verified Identity
            </span>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="p-5 sm:p-6 rounded-2xl nexa-surface border nexa-border space-y-4">
        <h3 className="text-sm font-bold">Edit Account Details</h3>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Display Name"
              icon={User}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Phone Number"
              icon={Phone}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Optional phone number"
            />
          </div>

          <Input
            label="Email Address"
            type="email"
            icon={Mail}
            value={email}
            readOnly
            helperText="Email is permanently tied to your account authentication."
          />

          {saveError && (
            <p className="text-xs text-rose-400">{saveError}</p>
          )}

          <div className="flex items-center justify-between pt-2">
            {savedSuccess ? (
              <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
                <Check className="w-3.5 h-3.5" /> Profile saved to database
              </span>
            ) : <div />}
            <Button type="submit" variant="primary" size="sm" isLoading={isSaving}>
              Save Profile
            </Button>
          </div>
        </form>
      </div>

      {/* Security Actions */}
      <div className="p-5 sm:p-6 rounded-2xl nexa-surface border nexa-border space-y-3">
        <h3 className="text-sm font-bold">Security Credentials</h3>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl nexa-surface-elevated border nexa-border">
          <div>
            <div className="text-xs font-semibold">Account Password</div>
            <div className="text-[11px] text-slate-400">Regularly rotating your password protects your workspace.</div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsPasswordModalOpen(true)}
            icon={KeyRound}
          >
            Change Password
          </Button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="p-5 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
          <ShieldAlert className="w-4 h-4" />
          <span>Danger Zone</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-semibold">Sign Out Account</div>
            <div className="text-[11px] text-slate-400">
              Clear your active session and return to authentication.
            </div>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={logout}
          >
            Sign Out
          </Button>
        </div>
      </div>

      {/* Change Password Modal */}
      <Modal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        title="Change Account Password"
        description="Enter your current password and a new secure password."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsPasswordModalOpen(false);
          }}
          className="space-y-4"
        >
          <Input label="Current Password" type="password" required />
          <Input label="New Password" type="password" required />
          <Input label="Confirm New Password" type="password" required />

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsPasswordModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Update Password
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

