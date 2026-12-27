import { FileCode2, FileText, Workflow } from 'lucide-react';
import { useState } from 'react';
import type { GeneratedFile } from '../types';
import { CodePane } from './CodePane';

interface ScriptsViewProps {
  files: GeneratedFile[];
}

export function ScriptsView({ files }: ScriptsViewProps) {
  const [selectedPath, setSelectedPath] = useState(files[1]?.path ?? files[0].path);
  const activeFile = files.find((f) => f.path === selectedPath) ?? files[0];

  const getFileIcon = (lang: GeneratedFile['language']) => {
    if (lang === 'yaml') return Workflow;
    if (lang === 'markdown') return FileText;
    return FileCode2;
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          ملفات السكربت والتجهيز المولّدة
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          كل ملف هنا يتغير فورياً عند تعديل الإعدادات في تبويب إعداد النسخة. يمكنك نسخ أي ملف منفرداً أو تحميل الحزمة الكاملة كملف ZIP جاهز للرفع إلى GitHub.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* File Explorer Sidebar */}
        <aside className="lg:col-span-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
            محتويات المستودع ({files.length} ملفات)
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/70">
            {files.map((file) => {
              const Icon = getFileIcon(file.language);
              const active = file.path === activeFile.path;
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedPath(file.path)}
                  className={`w-full text-right px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      active ? 'text-sky-700 dark:text-sky-400' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className="font-mono text-xs font-medium truncate text-right"
                      dir="ltr"
                    >
                      {file.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                      {file.summary}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Code Viewer */}
        <div className="lg:col-span-8 min-w-0">
          <CodePane file={activeFile} maxHeightClass="max-h-[680px]" />
        </div>
      </div>
    </div>
  );
}
