import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HardDrive,
  UploadCloud,
  FileText,
  FileCode,
  Image as ImageIcon,
  Trash2,
  Download,
  Search,
  AlertTriangle,
  CheckCircle2,
  Plus,
  MessageSquarePlus,
  ArrowUpRight,
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { useChat } from '../../context/ChatContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { SphereDotsLoader } from '../../components/common/SphereDotsLoader';

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function StoragePage() {
  const navigate = useNavigate();
  const { setActiveAttachments, createNewChat, selectChat } = useChat();

  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const loadStorage = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await StorageService.getSummary();
      setSummary(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load storage data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStorage();
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setSuccessMsg(null);
    setIsUploading(true);

    try {
      const res = await StorageService.upload(file);
      setSuccessMsg(`File "${file.name}" uploaded successfully.`);
      await loadStorage();
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (id, filename) => {
    if (!window.confirm(`Are you sure you want to delete "${filename}" from storage?`)) return;

    setError(null);
    setSuccessMsg(null);

    try {
      await StorageService.delete(id);
      setSuccessMsg(`File "${filename}" deleted.`);
      await loadStorage();
    } catch (err) {
      setError(err.message || 'Failed to delete file.');
    }
  };

  const handleUseInChat = (file) => {
    const attachment = {
      id: file.id || file._id,
      name: file.originalName,
      size: formatBytes(file.size),
      type: file.originalName.split('.').pop().toLowerCase(),
      fileId: file.id || file._id,
    };
    setActiveAttachments([attachment]);
    const newChatId = createNewChat();
    selectChat(newChatId);
    navigate('/chat');
  };

  if (isLoading && !summary) {
    return (
      <div className="p-16 flex items-center justify-center">
        <SphereDotsLoader size="md" text="Loading storage metrics..." />
      </div>
    );
  }

  const usedBytes = summary?.usedBytes || 0;
  const limitBytes = summary?.storageLimitBytes || 100 * 1024 * 1024;
  const remainingBytes = Math.max(0, limitBytes - usedBytes);
  const usedPercent = Math.min(100, Math.round((usedBytes / limitBytes) * 100));
  const isFull = usedBytes >= limitBytes;
  const isNearLimit = usedPercent >= 80 && !isFull;

  const files = summary?.files || [];
  const filteredFiles = files.filter((f) => {
    const matchesSearch = f.originalName.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'documents') return ['pdf', 'doc', 'docx', 'txt'].some((ext) => f.originalName.toLowerCase().endsWith(ext));
    if (selectedFilter === 'data') return ['csv', 'json', 'xlsx'].some((ext) => f.originalName.toLowerCase().endsWith(ext));
    if (selectedFilter === 'images') return ['png', 'jpg', 'jpeg', 'svg', 'webp'].some((ext) => f.originalName.toLowerCase().endsWith(ext));
    return true;
  });

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl glass-panel border border-white/10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest font-mono">USER FILE STORAGE</span>
            <Badge variant={summary?.plan === 'pro' ? 'pro' : 'default'} icon={HardDrive}>
              {(summary?.plan || 'free').toUpperCase()} PLAN
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Central Storage & File Manager</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Upload documents, images, and datasets. Use stored files directly in Nexa AI chat.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Storage Indicator Metric Card */}
      <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-slate-400 font-mono uppercase tracking-wider">TOTAL STORAGE CONSUMPTION</div>
            <div className="text-2xl font-extrabold text-white font-mono mt-1">
              {formatBytes(usedBytes)} / {formatBytes(limitBytes)}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Remaining capacity: <strong className="text-cyan-400">{formatBytes(remainingBytes)}</strong>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              isFull ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5' : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20'
            }`}>
              <UploadCloud className="w-4 h-4" />
              <span>{isUploading ? 'Uploading...' : 'Upload File'}</span>
              <input
                type="file"
                onChange={handleUpload}
                disabled={isFull || isUploading}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Storage Bar Indicator */}
        <div className="space-y-1.5 pt-2">
          <div className="w-full h-3 rounded-full bg-slate-800/80 overflow-hidden p-0.5 border border-white/5">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isFull ? 'bg-rose-500' : isNearLimit ? 'bg-amber-400' : 'bg-gradient-to-r from-cyan-500 to-blue-500'
              }`}
              style={{ width: `${usedPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>{usedPercent}% Storage Capacity Used</span>
            <span>{100 - usedPercent}% Available</span>
          </div>
        </div>

        {isNearLimit && (
          <p className="text-xs text-amber-300 flex items-center gap-1.5 font-mono">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Warning: Storage is {usedPercent}% full. Upgrade to Pro for 10 GB storage capacity.</span>
          </p>
        )}

        {isFull && (
          <p className="text-xs text-rose-400 flex items-center gap-1.5 font-mono">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Storage Full (100 MB Free Plan Capacity Exceeded). Delete files or upgrade to Pro to upload more.</span>
          </p>
        )}
      </div>

      {/* Storage Files List & Filter Bar */}
      <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search storage files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs py-2 pl-9 pr-3 bg-slate-800/60 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-800/60 p-1 border border-white/10 rounded-xl text-xs font-mono">
            {['all', 'documents', 'data', 'images'].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                  selectedFilter === filter ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {filteredFiles.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
              <HardDrive className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-semibold text-white">No Storage Files Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Upload your files here to manage your 100 MB free plan storage and use documents across chat conversations.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] font-mono text-slate-400 uppercase border-b border-white/10">
                <tr>
                  <th className="py-3 px-4">File Name</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">MIME Type</th>
                  <th className="py-3 px-4">Uploaded</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredFiles.map((file) => (
                  <tr key={file.id || file._id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-white flex items-center gap-2 max-w-xs truncate">
                      <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate" title={file.originalName}>{file.originalName}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-400">{formatBytes(file.size)}</td>
                    <td className="py-3 px-4 font-mono text-slate-500 text-[11px] truncate max-w-[120px]">{file.mimeType}</td>
                    <td className="py-3 px-4 text-slate-400">{new Date(file.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-right space-x-1">
                      <button
                        onClick={() => handleUseInChat(file)}
                        title="Use File in Chat"
                        className="p-1.5 rounded-lg text-cyan-400 hover:bg-cyan-500/10 transition-colors inline-flex items-center gap-1 font-mono text-[11px]"
                      >
                        <MessageSquarePlus className="w-3.5 h-3.5" />
                        <span>Chat</span>
                      </button>
                      <a
                        href={StorageService.getDownloadUrl(file.id || file._id)}
                        download={file.originalName}
                        title="Download File"
                        className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors inline-block"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => handleDelete(file.id || file._id, file.originalName)}
                        title="Delete File"
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
