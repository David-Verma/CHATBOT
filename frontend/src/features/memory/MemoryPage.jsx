import React, { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { Badge } from '../../components/common/Badge';
import {
  Brain,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  Search,
  Clock,
  Tag,
  AlertTriangle,
} from 'lucide-react';

export const MemoryPage = () => {
  const { memories = [], addMemory, updateMemory, deleteMemory, clearAllMemories } = useChat();
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [newFact, setNewFact] = useState('');
  const [newCategory, setNewCategory] = useState('Technical Preference');
  const [editingMemory, setEditingMemory] = useState(null);

  const memoryEnabled = user?.memoryEnabled ?? true;

  const filteredMemories = memories.filter(
    (m) =>
      (m.fact || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.category || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newFact.trim()) return;
    try {
      if (editingMemory) {
        await updateMemory(editingMemory.id, newFact.trim(), newCategory);
        showToast('Memory updated', 'success');
      } else {
        await addMemory(newFact.trim(), newCategory);
        showToast('New memory saved', 'success');
      }
    } catch {
      showToast('Failed to save memory', 'error');
    }
    setNewFact('');
    setEditingMemory(null);
    setIsAddModalOpen(false);
  };

  const handleDelete = async (id) => {
    try {
      await deleteMemory(id);
      showToast('Memory removed', 'info');
    } catch {
      showToast('Failed to remove memory', 'error');
    }
  };

  const toggleMemoryGlobal = (val) => {
    updateProfile({ memoryEnabled: val });
    showToast(val ? 'AI Memory Engine Activated' : 'AI Memory Engine Paused', 'info');
  };

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8 animate-fadeIn select-none">
      {/* Neural Hero Card */}
      <div className="relative p-8 rounded-3xl nexa-surface border nexa-border shadow-xl overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-2xl bg-indigo-600 shadow-glow-sm text-white shrink-0">
              <Brain className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold nexa-text-primary tracking-tight">
                  AI Memory Workspace
                </h1>
                <Badge variant="primary" icon={Sparkles}>
                  Active
                </Badge>
              </div>
              <p className="text-xs sm:text-sm nexa-text-muted max-w-xl">
                NEXA extracts and persists key facts from your conversations so you don't have to repeat technical context. You have total transparency and control over saved memories.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleMemoryGlobal(!memoryEnabled)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                memoryEnabled
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : 'bg-neutral-500/10 text-neutral-400 border-neutral-500/20'
              }`}
            >
              {memoryEnabled ? '● Memory Engine: Active' : '○ Memory Engine: Paused'}
            </button>
          </div>
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 nexa-text-muted" />
          <input
            type="text"
            placeholder="Search saved memories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full nexa-surface text-xs nexa-text-primary placeholder:text-neutral-500 rounded-xl pl-10 pr-4 py-2.5 border nexa-border focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          {memories.length > 0 && (
            <Button
              variant="danger"
              size="md"
              onClick={() => setIsClearModalOpen(true)}
              icon={Trash2}
            >
              Clear All
            </Button>
          )}
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              setEditingMemory(null);
              setNewFact('');
              setIsAddModalOpen(true);
            }}
            icon={Plus}
          >
            Add Memory Fact
          </Button>
        </div>
      </div>

      {/* Memory Cards Grid */}
      {filteredMemories.length === 0 ? (
        <div className="p-12 text-center rounded-2xl nexa-surface border nexa-border space-y-3">
          <Brain className="w-10 h-10 nexa-text-muted mx-auto" />
          <h3 className="text-sm font-bold nexa-text-primary">No saved memories found</h3>
          <p className="text-xs nexa-text-muted max-w-sm mx-auto">
            As you converse with NEXA, technical preferences will appear here automatically, or you can add facts manually.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMemories.map((mem) => (
            <div
              key={mem.id}
              className="p-5 rounded-2xl nexa-surface border nexa-border hover:border-neutral-400 dark:hover:border-neutral-600 transition-all space-y-3 flex flex-col justify-between shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="cyan" icon={Tag}>
                    {mem.category}
                  </Badge>
                  <span className="text-[10px] nexa-text-muted flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3" />
                    {mem.createdAt ? new Date(mem.createdAt).toLocaleDateString() : 'Active'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm nexa-text-primary font-medium leading-relaxed">
                  "{mem.fact}"
                </p>
              </div>

              <div className="pt-2 border-t nexa-border flex items-center justify-between text-xs nexa-text-muted">
                <span className="text-[10px] truncate max-w-[200px] font-mono">
                  Source: {mem.source || 'Conversation'}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEditingMemory(mem);
                      setNewFact(mem.fact);
                      setNewCategory(mem.category);
                      setIsAddModalOpen(true);
                    }}
                    title="Edit memory"
                    className="p-1.5 rounded-lg nexa-text-muted hover:text-indigo-400 hover:bg-neutral-500/10 transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(mem.id)}
                    title="Delete memory"
                    className="p-1.5 rounded-lg nexa-text-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Memory Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingMemory ? 'Edit AI Memory Fact' : 'Add AI Memory Fact'}
        description="Instruct NEXA to remember a specific fact or technical preference."
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <Input
            label="Category"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="e.g. Preferred Stack, Coding Style, Project Info"
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-medium nexa-text-primary">Memory Fact</label>
            <textarea
              rows={3}
              value={newFact}
              onChange={(e) => setNewFact(e.target.value)}
              placeholder="e.g. Always use TypeScript strict mode and modular architectural patterns."
              className="w-full nexa-input text-xs sm:text-sm rounded-xl border nexa-border p-3 outline-none focus:border-indigo-500"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Save Memory
            </Button>
          </div>
        </form>
      </Modal>

      {/* Clear All Confirmation Modal */}
      <Modal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        title="Clear All AI Memories?"
        description="This will permanently delete all extracted and manual memory facts."
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-500 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 text-rose-500" />
            <span>This action is irreversible. All personalized facts across your account will be purged.</span>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => setIsClearModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              size="md"
              onClick={() => {
                clearAllMemories();
                showToast('All memories purged', 'info');
                setIsClearModalOpen(false);
              }}
            >
              Purge All Memories
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
