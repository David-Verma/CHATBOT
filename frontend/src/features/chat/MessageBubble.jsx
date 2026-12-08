import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { CodeBlock } from './CodeBlock';
import {
  Copy,
  Check,
  RotateCw,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { SphereDotsLoader } from '../../components/common/SphereDotsLoader';

export const MessageBubble = ({
  message,
  isLast = false,
  isStreaming = false,
  onRegenerate,
}) => {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { showToast } = useToast();

  const isUser = message.sender === 'user';
  const hasError = message.error || false;

  const handleCopy = () => {
    if (typeof message.content === 'string') {
      navigator.clipboard.writeText(message.content);
      setCopied(true);
      showToast('Copied to clipboard', 'success');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const textToRead = typeof message.content === 'string'
        ? message.content.replace(/```[\s\S]*?```/g, 'Code snippet omitted.')
        : '';
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const renderFormattedContent = (rawContent) => {
    if (!rawContent) return null;
    let content = typeof rawContent === 'string' ? rawContent : JSON.stringify(rawContent);

    const codeBlockMatches = content.match(/```/g);
    if (codeBlockMatches && codeBlockMatches.length % 2 !== 0) {
      content += '\n```';
    }

    const segments = content.split(/(```[\s\S]*?```)/g);

    return segments.map((segment, segIdx) => {
      if (segment.startsWith('```') && segment.endsWith('```')) {
        const inner = segment.slice(3, -3);
        const firstNewline = inner.indexOf('\n');
        let language = 'javascript';
        let codeBody = inner;

        if (firstNewline !== -1) {
          const firstLine = inner.slice(0, firstNewline).trim();
          if (/^[a-zA-Z0-9_-]+$/.test(firstLine)) {
            language = firstLine;
            codeBody = inner.slice(firstNewline + 1);
          }
        }
        return <CodeBlock key={segIdx} language={language} code={codeBody.trim()} />;
      }

      return <div key={segIdx} className="space-y-2">{renderTextBlocks(segment)}</div>;
    });
  };

  const renderTextBlocks = (text) => {
    const lines = text.split('\n');
    const elements = [];
    let tableBuffer = [];

    const flushTable = () => {
      if (tableBuffer.length >= 2) {
        const headerRow = tableBuffer[0];
        const dataRows = tableBuffer.slice(2);

        const parseCells = (row) =>
          row.split('|').map((c) => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length - 1);

        const headers = parseCells(headerRow);

        elements.push(
          <div key={`table_${elements.length}`} className="my-3 overflow-x-auto rounded-lg border border-[#27272A] bg-[#111113]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#18181B] border-b border-[#27272A] text-[#F4F4F5] font-semibold">
                <tr>
                  {headers.map((h, hIdx) => (
                    <th key={hIdx} className="py-2.5 px-3">{renderInline(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]">
                {dataRows.map((r, rIdx) => {
                  const cells = parseCells(r);
                  return (
                    <tr key={rIdx} className="hover:bg-[#18181B]/50 transition-colors">
                      {cells.map((c, cIdx) => (
                        <td key={cIdx} className="py-2.5 px-3 text-[#A1A1AA]">{renderInline(c)}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      }
      tableBuffer = [];
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        tableBuffer.push(trimmed);
        continue;
      } else if (tableBuffer.length > 0) {
        flushTable();
      }

      if (trimmed.startsWith('### ')) {
        elements.push(
          <h3 key={i} className="text-xs sm:text-sm font-semibold text-[#F4F4F5] pt-3 pb-1">
            {renderInline(trimmed.slice(4))}
          </h3>
        );
      } else if (trimmed.startsWith('#### ')) {
        elements.push(
          <h4 key={i} className="text-xs font-medium text-[#A1A1AA] pt-1">
            {renderInline(trimmed.slice(5))}
          </h4>
        );
      } else if (trimmed.startsWith('## ')) {
        elements.push(
          <h2 key={i} className="text-sm sm:text-base font-bold text-[#F4F4F5] pt-4 pb-1.5 border-b border-[#27272A]">
            {renderInline(trimmed.slice(3))}
          </h2>
        );
      } else if (trimmed.startsWith('> ')) {
        elements.push(
          <blockquote key={i} className="pl-3 border-l-2 border-[#6366F1] text-xs text-[#A1A1AA] italic my-2">
            {renderInline(trimmed.slice(2))}
          </blockquote>
        );
      } else if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        elements.push(
          <li key={i} className="ml-4 list-disc text-[#F4F4F5] text-xs sm:text-sm my-0.5 leading-relaxed">
            {renderInline(trimmed.slice(2))}
          </li>
        );
      } else if (/^\d+\.\s/.test(trimmed)) {
        const itemContent = trimmed.replace(/^\d+\.\s/, '');
        elements.push(
          <li key={i} className="ml-4 list-decimal text-[#F4F4F5] text-xs sm:text-sm my-0.5 leading-relaxed">
            {renderInline(itemContent)}
          </li>
        );
      } else if (trimmed === '') {
        elements.push(<div key={i} className="h-1" />);
      } else {
        elements.push(
          <p key={i} className="text-xs sm:text-sm text-[#F4F4F5] leading-relaxed my-0.5">
            {renderInline(trimmed)}
          </p>
        );
      }
    }

    if (tableBuffer.length > 0) flushTable();
    return elements;
  };

  const renderInline = (text) => {
    if (!text) return null;

    const boldParts = text.split(/(\*\*.*?\*\*)/g);
    return boldParts.map((part, bIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={bIdx} className="font-semibold text-[#F4F4F5]">{part.slice(2, -2)}</strong>;
      }

      const codeParts = part.split(/(`.*?`)/g);
      return codeParts.map((sub, cIdx) => {
        if (sub.startsWith('`') && sub.endsWith('`')) {
          return (
            <code
              key={cIdx}
              className="px-1.5 py-0.5 rounded bg-[#18181B] border border-[#27272A] font-mono text-[11px] text-[#F4F4F5]"
            >
              {sub.slice(1, -1)}
            </code>
          );
        }
        return sub;
      });
    });
  };

  const formatModelBadge = () => {
    if (message.provider) return message.provider.toUpperCase();
    return message.model || 'Gemini 2.5 Pro';
  };

  // ================= 14. USER MESSAGE DESIGN =================
  if (isUser) {
    return (
      <div className="py-2 flex justify-end">
        <div className="max-w-[85%] sm:max-w-[75%] space-y-1">
          <div className="px-4 py-2.5 rounded-lg nexa-user-bubble border nexa-border text-xs sm:text-sm nexa-text-primary leading-relaxed shadow-xs">
            {message.attachments && message.attachments.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pb-2 mb-2 border-b nexa-border">
                {message.attachments.map((file, fIdx) => (
                  <div
                    key={fIdx}
                    className="flex items-center gap-1.5 px-2 py-1 rounded nexa-surface border nexa-border text-[11px] nexa-text-secondary"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span className="truncate max-w-[140px] font-medium nexa-text-primary">{file.name}</span>
                  </div>
                ))}
              </div>
            )}
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
        </div>
      </div>
    );
  }

  // ================= 15 & 16. AI MESSAGE DESIGN & HEADER =================
  return (
    <div className="py-3 group border-b nexa-border/40 last:border-b-0">
      <div className="space-y-2">
        {/* Compact AI Header */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#6366F1] font-bold text-sm">✦</span>
            <span className="font-semibold nexa-text-primary tracking-tight">NEXA</span>
            <span className="text-[11px] font-mono nexa-text-secondary px-1.5 py-0.2 rounded nexa-surface border nexa-border">
              {formatModelBadge()}
            </span>
            <div className="flex items-center gap-1 text-[10px] font-mono text-[#71717A]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              <span>Connected</span>
            </div>
          </div>
        </div>

        {/* Workspace Document Response Canvas */}
        <div className="leading-relaxed text-xs sm:text-sm nexa-text-primary pt-1">
          {hasError ? (
            <div className="p-3.5 rounded-lg bg-[#18181B] border border-[#F43F5E]/30 text-xs text-[#F43F5E] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{message.content || 'An error occurred while generating the response.'}</span>
            </div>
          ) : (
            renderFormattedContent(message.content)
          )}

          {/* Polished Generation / Streaming State */}
          {isStreaming && isLast && (
            <div className="flex items-center gap-2.5 mt-2.5 py-1.5 px-3 rounded-lg nexa-surface border nexa-border text-xs text-[#22D3EE] font-mono w-fit shadow-xs">
              <SphereDotsLoader size="xs" color="#22D3EE" />
              <span>Generating response...</span>
            </div>
          )}
        </div>

        {/* AI Response Action Bar */}
        {!isStreaming && !hasError && (
          <div className="flex items-center gap-2 pt-2 text-[#71717A] text-xs">
            <button
              type="button"
              onClick={handleCopy}
              title="Copy response"
              className="flex items-center gap-1 px-2 py-1 rounded hover:bg-[#18181B] hover:text-[#F4F4F5] transition-colors cursor-pointer text-[11px] font-mono"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '✓ Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={handleSpeak}
              title="Read aloud"
              className={`p-1 rounded hover:bg-[#18181B] hover:text-[#F4F4F5] transition-colors cursor-pointer ${
                isSpeaking ? 'text-[#6366F1]' : ''
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setLiked(liked === 'up' ? null : 'up')}
              title="Helpful"
              className={`p-1 rounded hover:bg-[#18181B] hover:text-[#F4F4F5] transition-colors cursor-pointer ${
                liked === 'up' ? 'text-[#10B981]' : ''
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setLiked(liked === 'down' ? null : 'down')}
              title="Not helpful"
              className={`p-1 rounded hover:bg-[#18181B] hover:text-[#F4F4F5] transition-colors cursor-pointer ${
                liked === 'down' ? 'text-[#F43F5E]' : ''
              }`}
            >
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>

            {onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                title="Regenerate answer"
                className="flex items-center gap-1 px-2 py-1 rounded hover:bg-[#18181B] hover:text-[#F4F4F5] transition-colors ml-auto text-[11px] font-mono cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Regenerate</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
