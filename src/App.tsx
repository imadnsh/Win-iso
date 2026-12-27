import JSZip from 'jszip';
import { Check } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BuilderView } from './components/BuilderView';
import { ReposView } from './components/ReposView';
import { ScriptsView } from './components/ScriptsView';
import { TopBar } from './components/TopBar';
import { WorkflowView } from './components/WorkflowView';
import { DEFAULT_CONFIG } from './data/presets';
import { generateAllFiles } from './generators/scriptsGenerator';
import type { ActiveTab, BuildConfig } from './types';

const STORAGE_KEY = 'nawa-lite-win10-config-v1';
const THEME_KEY = 'nawa-lite-theme';

function loadSavedConfig(): BuildConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<BuildConfig>;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      enabledModules: {
        ...DEFAULT_CONFIG.enabledModules,
        ...(parsed.enabledModules ?? {}),
      },
      workflow: {
        ...DEFAULT_CONFIG.workflow,
        ...(parsed.workflow ?? {}),
      },
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<BuildConfig>(() => loadSavedConfig());
  const [activeTab, setActiveTab] = useState<ActiveTab>('builder');
  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage errors
    }
  }, [config]);

  const files = useMemo(() => generateAllFiles(config), [config]);
  const workflowFile = files[0];

  const handleExportZip = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();
      for (const file of files) {
        zip.file(file.path, file.content);
      }
      zip.file(
        'scripts/drivers/PUT_DRIVERS_HERE.txt',
        'Place optional Toshiba Satellite L735 drivers (.inf/.cat/.sys) here (e.g. Intel HM65, Atheros/Realtek Wi-Fi, Synaptics) for automatic DISM injection.\n',
      );
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${config.projectName || 'win10-lite-toshiba'}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setExportNotice(`تم تنزيل حزمة ${config.projectName}.zip (${files.length + 1} ملفات جاهزة للرفع إلى GitHub)`);
      setTimeout(() => setExportNotice(null), 4000);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <TopBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onExportZip={handleExportZip}
        isExporting={isExporting}
      />

      {exportNotice && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-200">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{exportNotice}</span>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'builder' && (
          <BuilderView
            config={config}
            onChange={setConfig}
            onOpenScripts={() => setActiveTab('scripts')}
            onOpenWorkflow={() => setActiveTab('workflow')}
            isDark={isDark}
            onToggleTheme={() => setIsDark((d) => !d)}
          />
        )}
        {activeTab === 'scripts' && <ScriptsView files={files} />}
        {activeTab === 'workflow' && (
          <WorkflowView
            config={config}
            workflowFile={workflowFile}
            onChange={setConfig}
          />
        )}
        {activeTab === 'repos' && <ReposView />}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="leading-relaxed">
            نواة لايت — يولّد سكربتات مفتوحة المصدر تعمل على نسخ Windows 10 الرسمية فقط (لا يتضمن ملفات ISO أو مفاتيح تفعيل).
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('scripts')}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
            >
              السكربتات
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('workflow')}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
            >
              سير عمل GitHub
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('repos')}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
            >
              المصادر
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
