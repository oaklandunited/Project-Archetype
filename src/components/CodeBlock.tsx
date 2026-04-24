import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CodeBlock({ code, language = 'markdown' }: { code: string, language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden border border-[var(--panel-border)] bg-[#111]">
      <div className="flex items-center justify-between border-b border-[var(--panel-border)] bg-[#050505] px-4 py-2">
        <span className="text-xs font-mono font-bold text-[var(--accent)] uppercase tracking-widest">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 p-1.5 text-xs font-mono uppercase text-[#888] transition-colors hover:text-white"
        >
          {copied ? <Check size={14} className="text-[var(--accent)]" /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-[13px] leading-relaxed text-[#eee]">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
