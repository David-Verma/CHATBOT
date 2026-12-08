import React, { useState } from 'react';
import { Check, Copy, Code2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const CodeBlock = ({ language = 'javascript', code = '' }) => {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    showToast('Code snippet copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-lg overflow-hidden border nexa-border nexa-surface shadow-xs select-text">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between px-3.5 py-1.5 nexa-surface-elevated border-b nexa-border text-xs">
        <div className="flex items-center gap-1.5 font-mono text-[11px] nexa-text-secondary">
          <Code2 className="w-3.5 h-3.5 text-[#6366F1]" />
          <span>{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-0.5 rounded nexa-surface border nexa-border hover:bg-neutral-500/10 transition-colors text-[10px] font-mono cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#10B981]" />
              <span className="text-[#10B981]">✓ Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 nexa-text-muted" />
              <span className="nexa-text-secondary">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Content */}
      <div className="p-3.5 overflow-x-auto text-xs font-mono leading-relaxed nexa-text-primary selection:bg-[#6366F1]/30">
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};
