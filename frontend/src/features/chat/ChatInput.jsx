import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { useToast } from '../../context/ToastContext';
import {
  Paperclip,
  Send,
  Square,
  Globe,
  Mic,
  MicOff,
  ChevronDown,
  FileText,
  X,
  Sparkles,
} from 'lucide-react';

export const ChatInput = () => {
  const {
    sendMessage,
    isStreaming,
    stopStreaming,
    selectedModel,
    setSelectedModel,
    availableModels,
  } = useChat();

  const { showToast } = useToast();

  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);

  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [input]);

  // Click outside listener for model dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsModelDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if ((!input.trim() && attachments.length === 0) || isStreaming) return;

    let finalPrompt = input.trim();
    if (webSearchEnabled) {
      finalPrompt = `[Web Search Active] ${finalPrompt}`;
    }

    sendMessage(finalPrompt, attachments);
    setInput('');
    setAttachments([]);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newAttachments = files.map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
      file,
    }));

    setAttachments((prev) => [...prev, ...newAttachments]);
    showToast(`Attached ${files.length} file(s)`, 'info');
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleVoiceRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      showToast('Voice input is not supported in this browser.', 'error');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      showToast('Voice recording stopped.', 'info');
    } else {
      setIsRecording(true);
      showToast('Listening... Speak now', 'info');

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsRecording(false);
      };

      recognition.onerror = () => {
        setIsRecording(false);
        showToast('Could not record audio speech.', 'error');
      };

      recognition.start();
    }
  };

  const activeModelObj = availableModels.find((m) => m.id === selectedModel) || availableModels[0];

  return (
    <div className="w-full pb-4 px-4 sm:px-6 relative select-none">
      {/* Floating Centered Container (max-w-[850px]) */}
      <div className="max-w-[850px] mx-auto">
        <form
          onSubmit={handleSend}
          className="rounded-xl nexa-surface border nexa-border p-3 shadow-lg focus-within:border-[#6366F1] focus-within:ring-1 focus-within:ring-[#6366F1]/25 transition-all space-y-2"
        >
          {/* File Attachment Pills Row */}
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 pb-2 border-b nexa-border">
              {attachments.map((att, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md nexa-surface-elevated border nexa-border text-xs nexa-text-primary"
                >
                  <FileText className="w-3.5 h-3.5 text-[#6366F1] shrink-0" />
                  <span className="truncate max-w-[140px] font-medium">
                    {att.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(idx)}
                    className="p-0.5 rounded hover:bg-neutral-500/10 text-slate-400 hover:nexa-text-primary cursor-pointer ml-1"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Text Area Input */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Chatly AI anything..."
            className="w-full bg-transparent border-0 outline-none resize-none text-xs sm:text-sm nexa-text-primary placeholder:text-slate-400 leading-relaxed scrollbar-none px-1"
          />

          {/* Bottom Controls Bar */}
          <div className="flex items-center justify-between pt-1.5 border-t nexa-border">
            {/* Left Tools (Attach, Search, Voice) */}
            <div className="flex items-center gap-1">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                multiple
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Attach document or code file"
                className="p-1.5 rounded-md text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#18181B] transition-colors flex items-center gap-1.5 text-xs cursor-pointer"
              >
                <Paperclip className="w-4 h-4" />
                <span className="text-[11px] font-medium hidden sm:inline">Attach</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setWebSearchEnabled(!webSearchEnabled);
                  showToast(
                    !webSearchEnabled ? 'Web search enabled' : 'Web search disabled',
                    'info'
                  );
                }}
                title="Toggle real-time web search"
                className={`p-1.5 rounded-md transition-colors flex items-center gap-1.5 text-xs cursor-pointer ${
                  webSearchEnabled
                    ? 'bg-[#6366F1]/15 text-[#6366F1] border border-[#6366F1]/30'
                    : 'text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#18181B]'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span className="text-[11px] font-medium hidden sm:inline">Web</span>
              </button>

              <button
                type="button"
                onClick={toggleVoiceRecording}
                title="Voice input dictation"
                className={`p-1.5 rounded-md transition-colors flex items-center gap-1.5 text-xs cursor-pointer ${
                  isRecording
                    ? 'bg-[#F43F5E]/20 text-[#F43F5E] border border-[#F43F5E]/30 animate-pulse'
                    : 'text-[#71717A] hover:text-[#F4F4F5] hover:bg-[#18181B]'
                }`}
              >
                {isRecording ? <MicOff className="w-4 h-4 text-[#F43F5E]" /> : <Mic className="w-4 h-4" />}
                <span className="text-[11px] font-medium hidden sm:inline">Voice</span>
              </button>
            </div>

            {/* Right Controls (Model Selector & Send/Stop Button) */}
            <div className="flex items-center gap-2">
              {/* Model Dropdown Picker */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsModelDropdownOpen(!isModelDropdownOpen)}
                  className="px-2.5 py-1 rounded-md nexa-surface-elevated border nexa-border hover:border-neutral-400 text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-[#6366F1]" />
                  <span className="nexa-text-primary font-semibold truncate max-w-[110px]">
                    {activeModelObj?.name || 'Gemini 2.5 Pro'}
                  </span>
                  <ChevronDown className="w-3 h-3 nexa-text-muted" />
                </button>

                {isModelDropdownOpen && (
                  <div className="absolute bottom-full right-0 mb-2 w-56 p-1 rounded-lg nexa-surface-elevated border nexa-border nexa-modal-shadow z-50 space-y-0.5 animate-slideUp">
                    <div className="px-2 py-1 text-[10px] font-mono font-semibold nexa-text-muted uppercase tracking-wider">
                      AI ENGINE
                    </div>
                    {availableModels.map((model) => (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => {
                          setSelectedModel(model.id);
                          setIsModelDropdownOpen(false);
                          showToast(`Switched model to ${model.name}`, 'info');
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer text-left ${
                          selectedModel === model.id
                            ? 'bg-[#6366F1]/10 font-bold border border-[#6366F1]/20 text-[#6366F1]'
                            : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#18181B]'
                        }`}
                      >
                        <div className="truncate">
                          <div>{model.name}</div>
                          <div className="text-[10px] text-[#71717A] font-mono">{model.model}</div>
                        </div>
                        {selectedModel === model.id && (
                          <span className="text-[#6366F1] font-bold text-xs">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Send / Stop Streaming Button */}
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  title="Stop generation"
                  className="w-8 h-8 rounded-md bg-[#F43F5E] hover:bg-[#E11D48] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim() && attachments.length === 0}
                  title="Send message"
                  className="w-8 h-8 rounded-md bg-[#6366F1] hover:bg-[#4F46E5] text-white disabled:opacity-30 disabled:hover:bg-[#6366F1] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
