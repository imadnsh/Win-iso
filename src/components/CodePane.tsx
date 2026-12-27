import { Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';
import type { GeneratedFile } from '../types';

interface CodePaneProps {
  file: GeneratedFile;
  maxHeightClass?: string;
}

export function CodePane({ file, maxHeightClass = 'max-h-[640px]' }: CodePaneProps) {
  const [copied, setCopied] = useState(false);

  const lineCount = file.content.split('\n').length;
  const byteSize = new Blob([file.content]).size;
  const sizeLabel =
    byteSize >= 1024 ? `${(byteSize / 1024).toFixed(1)} KB` : `${byteSize} B`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = file.content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownloadSingle = () => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const lines = file.content.split('\n');

  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-950">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm text-slate-100 font-mono" dir="ltr">
            <span className="truncate font-medium">{file.path}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5 tabular-nums">
            <span>{file.language.toUpperCase()}</span>
            <span aria-hidden="true">·</span>
            <span>{lineCount} سطر</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">{sizeLabel}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>تم النسخ</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>نسخ الكود</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadSingle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>تنزيل الملف</span>
          </button>
        </div>
      </div>

      {/* File summary row */}
      <div className="px-4 py-2.5 text-xs text-slate-300 bg-slate-900/60 border-b border-slate-800/80">
        {file.summary}
      </div>

      {/* LTR code viewport with line numbers */}
      <div className={`overflow-auto code-scroll ${maxHeightClass}`} dir="ltr">
        <table className="w-full text-left border-collapse font-mono text-[12.5px] leading-6">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-slate-900/70">
                <td className="select-none text-right pr-3 pl-4 text-slate-500 tabular-nums align-top w-12 border-r border-slate-800/70">
                  {idx + 1}
                </td>
                <td className="pl-4 pr-6 whitespace-pre text-slate-200">
                  {line || ' '}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
