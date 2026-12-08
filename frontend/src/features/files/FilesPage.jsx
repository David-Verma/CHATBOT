import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChat } from '../../context/ChatContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import {
  UploadCloud,
  FileText,
  FileSpreadsheet,
  FileCode,
  Image as ImageIcon,
  Trash2,
  MessageSquare,
  CheckCircle2,
  Loader2,
  HardDrive,
  Search,
} from 'lucide-react';

export const FilesPage = () => {
  const navigate = useNavigate();
  const { files = [], uploadFile, deleteFile, createNewChat, sendMessage } = useChat();
  const { showToast } = useToast();
  const [isDragging, setIsDragging] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    for (const f of droppedFiles) {
      try {
        await uploadFile(f);
        showToast(`Uploaded ${f.name}`, 'success');
      } catch {
        showToast(`Failed to upload ${f.name}`, 'error');
      }
    }
  };

  const handleFileSelect = async (e) => {
    const selected = Array.from(e.target.files || []);
    for (const f of selected) {
      try {
        await uploadFile(f);
        showToast(`Uploaded ${f.name}`, 'success');
      } catch {
        showToast(`Failed to upload ${f.name}`, 'error');
      }
    }
  };

  const handleChatWithFile = (file) => {
    const chatId = createNewChat();
    sendMessage(`Please analyze this attached document: ${file.name}`, [file]);
    navigate('/chat');
  };

  const handleDelete = async (fileId, fileName) => {
    try {
      await deleteFile(fileId);
      showToast(`Deleted ${fileName}`, 'info');
    } catch {
      showToast('Delete failed', 'error');
    }
  };

  const getFileIcon = (type) => {
    switch ((type || '').toLowerCase()) {
      case 'pdf':
        return <FileText className="w-5 h-5 text-rose-400" />;
      case 'csv':
      case 'xlsx':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-400" />;
      case 'docx':
      case 'txt':
        return <FileText className="w-5 h-5 text-cyan-400" />;
      case 'png':
      case 'jpg':
      case 'jpeg':
        return <ImageIcon className="w-5 h-5 text-purple-400" />;
      default:
        return <FileCode className="w-5 h-5 text-indigo-400" />;
    }
  };

  const filteredFiles = files.filter((f) =>
    (f.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8 animate-fadeIn select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold nexa-text-primary tracking-tight">
            Document & File Workspace
          </h1>
          <p className="text-xs sm:text-sm nexa-text-muted mt-1">
            Upload technical documents, spreadsheets, and specifications to chat with grounded context.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="cyan" icon={HardDrive}>
            Workspace Active
          </Badge>
        </div>
      </div>

      {/* Drag and Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`p-8 rounded-2xl border-2 border-dashed transition-all duration-200 text-center cursor-pointer flex flex-col items-center justify-center space-y-3 select-none ${
          isDragging
            ? 'border-indigo-500 bg-indigo-500/10 scale-[1.01]'
            : 'nexa-border hover:border-indigo-500/50 nexa-surface'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileSelect}
        />

        <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shadow-glow-sm">
          <UploadCloud className="w-6 h-6" />
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-bold nexa-text-primary">
            {isDragging ? 'Drop files right here' : 'Click or drag files here to upload'}
          </h3>
          <p className="text-xs nexa-text-muted">
            Supports PDF, DOCX, TXT, CSV, and code files up to 10MB each.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {['PDF', 'DOCX', 'TXT', 'CSV', 'JSON'].map((ext) => (
            <span
              key={ext}
              className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold nexa-badge"
            >
              .{ext}
            </span>
          ))}
        </div>
      </div>

      {/* Search & File List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold nexa-text-primary">Uploaded Documents ({files.length})</h2>
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 nexa-text-muted" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full nexa-surface text-xs nexa-text-primary placeholder:text-neutral-500 rounded-xl pl-8 pr-3 py-1.5 border nexa-border focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {filteredFiles.length === 0 ? (
          <div className="p-8 text-center text-xs nexa-text-muted rounded-2xl nexa-surface border nexa-border">
            No uploaded files found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFiles.map((file) => (
              <div
                key={file.id}
                className="p-4 rounded-2xl nexa-surface border nexa-border hover:border-neutral-400 dark:hover:border-neutral-600 transition-all flex flex-col justify-between space-y-4 shadow-2xs"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl nexa-surface-elevated border nexa-border shrink-0">
                    {getFileIcon(file.type)}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="text-xs font-semibold nexa-text-primary truncate" title={file.name}>
                      {file.name}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] nexa-text-muted font-mono">
                      <span>{file.size}</span>
                      <span>•</span>
                      <span className="text-emerald-500 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Ready
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t nexa-border flex items-center justify-between text-xs">
                  <span className="text-[10px] nexa-text-muted">
                    {file.uploadedAt ? new Date(file.uploadedAt).toLocaleDateString() : 'Just now'}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleChatWithFile(file)}
                      icon={MessageSquare}
                    >
                      Chat
                    </Button>
                    <button
                      onClick={() => handleDelete(file.id, file.name)}
                      title="Delete file"
                      className="p-1.5 rounded-lg nexa-text-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
