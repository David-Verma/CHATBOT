import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { Avatar } from '../common/Avatar';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { ChatLockModal } from '../chat/ChatLockModal';
import {
  Plus,
  Search,
  MessageSquare,
  Brain,
  FolderOpen,
  HardDrive,
  BarChart3,
  Settings,
  ShieldAlert,
  Pin,
  Trash2,
  Edit2,
  Lock,
  Sparkles,
  LogOut,
  ChevronDown,
  X,
  User,
  Sliders,
  Home,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user, isAuthenticated, logout, updateUser, updateProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const {
    conversations = [],
    activeChatId,
    selectChat,
    createNewChat,
    renameChat,
    deleteChat,
    togglePinChat,
    unlockedTokensMap,
    setUnlockedToken,
  } = useChat();

  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [editingChatId, setEditingChatId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isEditNameModalOpen, setIsEditNameModalOpen] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');
  const [isSavingName, setIsSavingName] = useState(false);
  const [nameSaveError, setNameSaveError] = useState('');

  // Chat Lock Modal State
  const [lockModalChat, setLockModalChat] = useState(null);
  const [lockModalMode, setLockModalMode] = useState('set_pin');
  const [isLockModalOpen, setIsLockModalOpen] = useState(false);

  const handleStartRename = (e, chat) => {
    e.stopPropagation();
    setEditingChatId(chat.id);
    setEditTitle(chat.title);
  };

  const handleSaveRename = (e, chatId) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      renameChat(chatId, editTitle.trim());
    }
    setEditingChatId(null);
  };

  const handleNewChat = () => {
    createNewChat();
    navigate('/chat');
    if (onClose) onClose();
  };

  const handleSaveName = async (e) => {
    e.preventDefault();
    if (!editedName.trim()) return;

    setIsSavingName(true);
    setNameSaveError('');

    try {
      await updateProfile({ name: editedName.trim() });
      setIsEditNameModalOpen(false);
      setIsProfileMenuOpen(false);
    } catch (err) {
      setNameSaveError(err.message || 'Failed to update name.');
    } finally {
      setIsSavingName(false);
    }
  };

  const handleOpenLockModal = (e, chat) => {
    e.stopPropagation();
    setLockModalChat(chat);
    setLockModalMode(chat.isLocked ? 'enter_pin' : 'set_pin');
    setIsLockModalOpen(true);
  };

  const handleChatSelect = (chat) => {
    selectChat(chat.id);
    navigate('/chat');
    if (onClose) onClose();
  };

  const filteredChats = conversations.filter((c) =>
    (c.title || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedChats = filteredChats.filter((c) => c.isPinned);
  const unpinnedChats = filteredChats.filter((c) => !c.isPinned);

  // Group unpinned chats by date
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterdayStart = todayStart - 86400000;
  const sevenDaysStart = todayStart - 6 * 86400000;

  const todayChats = [];
  const yesterdayChats = [];
  const weekChats = [];
  const olderChats = [];

  unpinnedChats.forEach((c) => {
    const t = c.updatedAt ? new Date(c.updatedAt).getTime() : Date.now();
    if (t >= todayStart) todayChats.push(c);
    else if (t >= yesterdayStart) yesterdayChats.push(c);
    else if (t >= sevenDaysStart) weekChats.push(c);
    else olderChats.push(c);
  });

  return (
    <>
      <aside
        className={`fixed top-0 left-0 bottom-0 z-40 w-64 bg-[#111113] border-r border-[#27272A] flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 select-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header & Brand Mark */}
        <div className="p-3 border-b border-[#27272A] space-y-2.5">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group" title="Chatly AI - Return to Landing Page">
              <div className="w-6 h-6 rounded-md bg-[#000000] border border-[#2A2A2A] flex items-center justify-center font-bold text-[#D6FF3F] text-xs transition-transform group-hover:scale-105">
                ✦
              </div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-sm tracking-tight text-var(--text-primary)">Chatly</span>
                <span className="text-[10px] font-mono text-[#D6FF3F]">AI</span>
              </div>
            </Link>
            <div className="flex items-center gap-1">
              <button
                onClick={toggleTheme}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-1.5 rounded-md text-[#71717A] hover:text-[#F4F4F5] hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-[#F59E0B]" />
                ) : (
                  <Moon className="w-4 h-4 text-[#6366F1]" />
                )}
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded-md text-[#71717A] hover:text-[#F4F4F5] lg:hidden cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* New Chat Button (Restrained Electric Indigo) */}
          <button
            onClick={handleNewChat}
            className="w-full py-1.5 px-3 rounded-md bg-[#6366F1] hover:bg-[#4F46E5] text-white font-medium text-xs flex items-center justify-between transition-colors active:scale-[0.98] cursor-pointer"
          >
            <span className="flex items-center gap-1.5 font-semibold">
              <Plus className="w-3.5 h-3.5" /> New Conversation
            </span>
            <span className="px-1.5 py-0.2 rounded bg-white/20 text-[10px] font-mono">⌘K</span>
          </button>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#09090B] text-xs text-[#F4F4F5] placeholder:text-[#71717A] rounded-md pl-8 pr-2.5 py-1.5 border border-[#27272A] focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]/30 transition-colors"
            />
          </div>
        </div>

        {/* Scrollable Conversation List */}
        <div className="flex-1 overflow-y-auto px-2 space-y-3 py-2 scrollbar-thin">
          {/* PINNED SECTION */}
          {pinnedChats.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-2 text-[10px] font-mono font-semibold text-[#6366F1] uppercase tracking-wider flex items-center gap-1">
                <Pin className="w-3 h-3" /> Pinned
              </div>
              {pinnedChats.map((chat) => (
                <ConversationItem
                  key={chat.id}
                  chat={chat}
                  isActive={location.pathname === '/chat' && activeChatId === chat.id}
                  isEditing={editingChatId === chat.id}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSelect={() => handleChatSelect(chat)}
                  onRename={(e) => handleStartRename(e, chat)}
                  onSaveRename={(e) => handleSaveRename(e, chat.id)}
                  onTogglePin={() => togglePinChat(chat.id)}
                  onDelete={() => deleteChat(chat.id)}
                  onLockToggle={(e) => handleOpenLockModal(e, chat)}
                />
              ))}
            </div>
          )}

          {/* TODAY CHATS */}
          {todayChats.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-2 text-[10px] font-mono font-semibold text-[#71717A] uppercase tracking-wider">
                Today
              </div>
              {todayChats.map((chat) => (
                <ConversationItem
                  key={chat.id}
                  chat={chat}
                  isActive={location.pathname === '/chat' && activeChatId === chat.id}
                  isEditing={editingChatId === chat.id}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSelect={() => handleChatSelect(chat)}
                  onRename={(e) => handleStartRename(e, chat)}
                  onSaveRename={(e) => handleSaveRename(e, chat.id)}
                  onTogglePin={() => togglePinChat(chat.id)}
                  onDelete={() => deleteChat(chat.id)}
                  onLockToggle={(e) => handleOpenLockModal(e, chat)}
                />
              ))}
            </div>
          )}

          {/* YESTERDAY CHATS */}
          {yesterdayChats.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-2 text-[10px] font-mono font-semibold text-[#71717A] uppercase tracking-wider">
                Yesterday
              </div>
              {yesterdayChats.map((chat) => (
                <ConversationItem
                  key={chat.id}
                  chat={chat}
                  isActive={location.pathname === '/chat' && activeChatId === chat.id}
                  isEditing={editingChatId === chat.id}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSelect={() => handleChatSelect(chat)}
                  onRename={(e) => handleStartRename(e, chat)}
                  onSaveRename={(e) => handleSaveRename(e, chat.id)}
                  onTogglePin={() => togglePinChat(chat.id)}
                  onDelete={() => deleteChat(chat.id)}
                  onLockToggle={(e) => handleOpenLockModal(e, chat)}
                />
              ))}
            </div>
          )}

          {/* PREVIOUS 7 DAYS */}
          {weekChats.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-2 text-[10px] font-mono font-semibold text-[#71717A] uppercase tracking-wider">
                Previous 7 Days
              </div>
              {weekChats.map((chat) => (
                <ConversationItem
                  key={chat.id}
                  chat={chat}
                  isActive={location.pathname === '/chat' && activeChatId === chat.id}
                  isEditing={editingChatId === chat.id}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSelect={() => handleChatSelect(chat)}
                  onRename={(e) => handleStartRename(e, chat)}
                  onSaveRename={(e) => handleSaveRename(e, chat.id)}
                  onTogglePin={() => togglePinChat(chat.id)}
                  onDelete={() => deleteChat(chat.id)}
                  onLockToggle={(e) => handleOpenLockModal(e, chat)}
                />
              ))}
            </div>
          )}

          {/* OLDER CHATS */}
          {olderChats.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-2 text-[10px] font-mono font-semibold text-[#71717A] uppercase tracking-wider">
                Older
              </div>
              {olderChats.map((chat) => (
                <ConversationItem
                  key={chat.id}
                  chat={chat}
                  isActive={location.pathname === '/chat' && activeChatId === chat.id}
                  isEditing={editingChatId === chat.id}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSelect={() => handleChatSelect(chat)}
                  onRename={(e) => handleStartRename(e, chat)}
                  onSaveRename={(e) => handleSaveRename(e, chat.id)}
                  onTogglePin={() => togglePinChat(chat.id)}
                  onDelete={() => deleteChat(chat.id)}
                  onLockToggle={(e) => handleOpenLockModal(e, chat)}
                />
              ))}
            </div>
          )}

          {unpinnedChats.length === 0 && pinnedChats.length === 0 && (
            <div className="px-2 py-4 text-center text-[11px] text-[#71717A]">
              No conversations found
            </div>
          )}

          {/* WORKSPACE NAVIGATION */}
          <div className="pt-2 border-t border-[#27272A] space-y-0.5">
            <div className="px-2 text-[10px] font-mono font-semibold text-[#71717A] uppercase tracking-wider">
              Workspace
            </div>

            <SidebarNavLink
              to="/"
              icon={Home}
              label="Chatly AI Home"
              isActive={location.pathname === '/'}
              onClick={onClose}
            />

            <SidebarNavLink
              to="/memory"
              icon={Brain}
              label="AI Memory"
              isActive={location.pathname === '/memory'}
              onClick={onClose}
            />

            <SidebarNavLink
              to="/storage"
              icon={HardDrive}
              label="Storage"
              isActive={location.pathname === '/storage'}
              onClick={onClose}
            />

            <SidebarNavLink
              to="/files"
              icon={FolderOpen}
              label="Documents & Files"
              isActive={location.pathname === '/files'}
              onClick={onClose}
            />

            <SidebarNavLink
              to="/usage"
              icon={BarChart3}
              label="Usage & Quotas"
              isActive={location.pathname === '/usage'}
              onClick={onClose}
            />

            <SidebarNavLink
              to="/settings"
              icon={Settings}
              label="Settings"
              isActive={location.pathname === '/settings'}
              onClick={onClose}
            />

            {user?.role === 'admin' && (
              <SidebarNavLink
                to="/admin"
                icon={ShieldAlert}
                label="Admin Portal"
                badge="Admin"
                badgeVariant="cyan"
                isActive={location.pathname === '/admin'}
                onClick={onClose}
              />
            )}
          </div>
        </div>

        {/* Bottom User Profile or Guest Controls */}
        <div className="p-2 border-t border-[#27272A] relative bg-[#111113]">
          {!isAuthenticated ? (
            <div className="p-2.5 rounded-lg bg-[#18181B] border border-[#27272A] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#F4F4F5] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#D6FF3F] animate-pulse" />
                  Guest Mode Active
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-[#A1A1AA] border border-[#27272A]">
                  Temporary
                </span>
              </div>
              <p className="text-[10px] text-[#A1A1AA] leading-tight">
                Sign in to sync your conversation history & memory across devices.
              </p>
              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="w-full py-1 text-center text-xs font-medium text-[#F4F4F5] bg-[#27272A] hover:bg-[#3F3F46] rounded transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={onClose}
                  className="w-full py-1 text-center text-xs font-semibold text-[#0B0B0A] bg-[#D6FF3F] hover:bg-[#A9CC25] rounded transition-colors"
                >
                  Register
                </Link>
              </div>
            </div>
          ) : (
            <>
              {isProfileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)} />
                  <div className="absolute bottom-full left-2 right-2 mb-2 p-1 rounded-lg bg-[#111113] border border-[#27272A] nexa-modal-shadow z-50 space-y-0.5 animate-slideUp">
                    <button
                      type="button"
                      onClick={() => {
                        setEditedName(user?.name || '');
                        setIsEditNameModalOpen(true);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#18181B] transition-colors text-left cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>Edit Display Name</span>
                    </button>
                    <Link
                      to="/settings"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#18181B] transition-colors block text-left"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Settings & Preferences</span>
                    </Link>
                    <div className="pt-0.5 border-t border-[#27272A]">
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-[#F43F5E] hover:bg-[#F43F5E]/10 transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}

              <div
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center justify-between p-1.5 rounded-md hover:bg-[#18181B] transition-colors cursor-pointer select-none"
              >
                <div className="flex items-center gap-2 truncate">
                  <Avatar name={user?.name || 'User'} size="sm" status="online" />
                  <div className="truncate text-left">
                    <div className="text-xs font-semibold truncate text-[#F4F4F5]">
                      {user?.name || 'Your Account'}
                    </div>
                    <div className="text-[10px] text-[#A1A1AA] capitalize flex items-center gap-1 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      {(user?.plan || 'free')} Tier
                    </div>
                  </div>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-[#71717A] transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
              </div>
            </>
          )}
        </div>
      </aside>

      <Modal
        isOpen={isEditNameModalOpen}
        onClose={() => setIsEditNameModalOpen(false)}
        title="Edit Display Name"
        description="Update your authenticated account name."
      >
        <form onSubmit={handleSaveName} className="space-y-4">
          <Input
            label="Full Name"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            placeholder="Enter your name"
            required
            autoFocus
          />

          {nameSaveError && (
            <p className="text-xs text-[#F43F5E]">{nameSaveError}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsEditNameModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isSavingName}
              disabled={!editedName.trim()}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Chat Lock / PIN Modal */}
      {lockModalChat && (
        <ChatLockModal
          isOpen={isLockModalOpen}
          onClose={() => {
            setIsLockModalOpen(false);
            setLockModalChat(null);
          }}
          conversation={lockModalChat}
          mode={lockModalMode}
          onLockSuccess={(updatedChat) => {
            const targetId = updatedChat?.conversationId || updatedChat?.id || lockModalChat.id;
            if (updatedChat?.unlockToken) {
              setUnlockedToken(targetId, updatedChat.unlockToken);
            }
            selectChat(targetId);
            setIsLockModalOpen(false);
            setLockModalChat(null);
          }}
          onUnlockSuccess={(chatId, unlockToken) => {
            if (unlockToken) {
              setUnlockedToken(chatId, unlockToken);
            }
            selectChat(chatId);
            setIsLockModalOpen(false);
            setLockModalChat(null);
          }}
        />
      )}
    </>
  );
};

const ConversationItem = ({
  chat,
  isActive,
  isEditing,
  editTitle,
  setEditTitle,
  onSelect,
  onRename,
  onSaveRename,
  onTogglePin,
  onDelete,
  onLockToggle,
}) => {
  return (
    <div
      onClick={onSelect}
      className={`group relative flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer select-none ${
        isActive
          ? 'bg-[#6366F1]/10 font-medium text-[#F4F4F5] border-l-2 border-[#6366F1]'
          : 'hover:bg-[#18181B] text-[#A1A1AA] hover:text-[#F4F4F5]'
      }`}
    >
      <div className="flex items-center gap-2 truncate flex-1 mr-2">
        {chat.isLocked ? (
          <Lock className="w-3.5 h-3.5 shrink-0 text-[#22D3EE]" title="Locked Chat" />
        ) : (
          <MessageSquare
            className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#6366F1]' : 'text-[#71717A]'}`}
          />
        )}
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            autoFocus
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={onSaveRename}
            onKeyDown={(e) => e.key === 'Enter' && onSaveRename(e)}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-[#09090B] px-1.5 py-0.5 rounded border border-[#6366F1] text-xs text-[#F4F4F5] outline-none"
          />
        ) : (
          <span className="truncate">{chat.title}</span>
        )}
      </div>

      {/* Action Buttons on Hover */}
      <div className="opacity-0 group-hover:opacity-100 flex items-center gap-0.5 transition-opacity">
        <button
          onClick={onLockToggle}
          title={chat.isLocked ? 'Lock Options' : 'Lock Chat'}
          className="p-1 rounded text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#27272A]"
        >
          <Lock className={`w-3 h-3 ${chat.isLocked ? 'text-[#22D3EE]' : ''}`} />
        </button>
        <button
          onClick={onTogglePin}
          title={chat.isPinned ? 'Unpin' : 'Pin'}
          className="p-1 rounded text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#27272A]"
        >
          <Pin className={`w-3 h-3 ${chat.isPinned ? 'text-[#6366F1] fill-[#6366F1]' : ''}`} />
        </button>
        <button
          onClick={onRename}
          title="Rename"
          className="p-1 rounded text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#27272A]"
        >
          <Edit2 className="w-3 h-3" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          title="Delete"
          className="p-1 rounded text-[#71717A] hover:text-[#F43F5E] hover:bg-[#F43F5E]/10"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

const SidebarNavLink = ({
  to,
  icon: Icon,
  label,
  badge,
  badgeVariant,
  isActive,
  onClick,
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
        isActive
          ? 'bg-[#6366F1]/10 font-semibold text-[#F4F4F5] border-l-2 border-[#6366F1]'
          : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#18181B]'
      }`}
    >
      <div className="flex items-center gap-2">
        <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#6366F1]' : 'text-[#71717A]'}`} />
        <span>{label}</span>
      </div>
      {badge && <Badge variant={badgeVariant || 'default'}>{badge}</Badge>}
    </Link>
  );
};
