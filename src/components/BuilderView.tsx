import { Moon, RotateCcw, Sun, HardDrive, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import {
  DEBLOAT_MODULES,
  EDITIONS,
  HARDWARE_PROFILE,
  LINUX_DISTROS,
  applyPreset,
  calculateMetrics,
} from '../data/presets';
import type {
  BootMode,
  BuildConfig,
  CompressionMode,
  RamOption,
  SkydiveMode,
  WslVersion,
} from '../types';

interface BuilderViewProps {
  config: BuildConfig;
  onChange: (next: BuildConfig) => void;
  onOpenScripts: () => void;
  onOpenWorkflow: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const WORKBENCH_IMG = '/src/assets/images/toshiba_ssd_workbench_1798403671481.jpg';

const CATEGORY_LABELS: Record<string, string> = {
  apps: 'التطبيقات الاستهلاكية',
  privacy: 'الخصوصية والتتبع',
  services: 'الخدمات والرسوميات',
  storage: 'التخزين وحماية SSD',
};

export function BuilderView({
  config,
  onChange,
  onOpenScripts,
  onOpenWorkflow,
  isDark,
  onToggleTheme,
}: BuilderViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const metrics = calculateMetrics(config);

  const toggleModule = (id: string) => {
    onChange({
      ...config,
      enabledModules: {
        ...config.enabledModules,
        [id]: !config.enabledModules[id],
      },
    });
  };

  const handlePreset = (preset: 'toshiba-balanced' | 'ultra-small' | 'wsl-dev') => {
    onChange(applyPreset(preset));
  };

  const categories: Array<'apps' | 'privacy' | 'services' | 'storage'> = [
    'apps',
    'privacy',
    'services',
    'storage',
  ];

  return (
    <div className="space-y-10">
      {/* Split Hero Row (2-column balanced, items-stretch) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>{HARDWARE_PROFILE.model}</span>
              <span aria-hidden="true">·</span>
              <span>Core i5 2nd Gen</span>
              <span aria-hidden="true">·</span>
              <span>Legacy BIOS (MBR)</span>
              <span aria-hidden="true">·</span>
              <span>Crucial 480GB SSD</span>
            </div>

            <h1
              className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              بناء نسخة ويندوز 10 لايت خفيفة ومدعومة بتحديثات مايكروسوفت
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              اضبط مكونات النسخة كما تريد، واجمع سكربتات التخفيف المجربة مع WSL وتوزيعة لينكس صغيرة وبديل Skydive خفيف، ثم نزّل حزمة GitHub كاملة جاهزة لتجربة الإقلاع داخل Actions عبر QEMU.
            </p>
          </div>

          {/* Workspace toolbar: Presets + theme switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">إعداد سريع:</span>
              <button
                type="button"
                onClick={() => handlePreset('toshiba-balanced')}
                className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-600 dark:hover:border-sky-400 text-slate-800 dark:text-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                موصى به للتوشيبا
              </button>
              <button
                type="button"
                onClick={() => handlePreset('ultra-small')}
                className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-600 dark:hover:border-sky-400 text-slate-800 dark:text-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                أخف حجم ممكن
              </button>
              <button
                type="button"
                onClick={() => handlePreset('wsl-dev')}
                className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-600 dark:hover:border-sky-400 text-slate-800 dark:text-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                مطور WSL متكامل
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>فاتح</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>داكن</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handlePreset('toshiba-balanced')}
                aria-label="إعادة الضبط"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>إعادة</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hero Visual Frame */}
        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 min-h-[220px]">
          {!imgFailed ? (
            <img
              src={WORKBENCH_IMG}
              alt="لابتوب محمول كلاسيكي بجانب قرص SATA SSD على طاولة عمل هادئة"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-600 dark:text-slate-400 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800">
              <HardDrive className="w-10 h-10 mb-3 opacity-70" aria-hidden="true" />
              <span className="text-sm font-medium">{HARDWARE_PROFILE.model}</span>
              <span className="text-xs mt-1">{HARDWARE_PROFILE.storage}</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent text-white">
            <div className="text-xs text-slate-200 font-mono" dir="ltr">
              {HARDWARE_PROFILE.cpu}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              الإقلاع: {HARDWARE_PROFILE.biosKey} لـ BIOS · {HARDWARE_PROFILE.bootMenuKey} لقائمة الإقلاع
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-column estimate strip */}
      <section
        aria-label="تقديرات البناء الحالية"
        className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200 dark:divide-slate-800"
      >
        <div className="p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">حجم ملف ISO (تقديري)</div>
          <div className="mt-1.5 text-2xl font-bold font-display text-slate-900 dark:text-slate-100 tabular-nums">
            <span dir="ltr">{metrics.estimatedIsoGb} GB</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {config.compression === 'recovery-esd' ? 'ضغط ESD الأقصى' : config.compression === 'max-lzx' ? 'ضغط WIM LZX' : 'ضغط سريع'}
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">مساحة التثبيت (Crucial 480GB)</div>
          <div className="mt-1.5 text-2xl font-bold font-display text-slate-900 dark:text-slate-100 tabular-nums">
            <span dir="ltr">~{metrics.estimatedDiskGb} GB</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            يبقى <span dir="ltr">{metrics.freeSpaceOn480Gb} GB</span> مساحة فارغة
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">الرام بالخمول (تقديري)</div>
          <div className="mt-1.5 text-2xl font-bold font-display text-slate-900 dark:text-slate-100 tabular-nums">
            <span dir="ltr">~{metrics.estimatedIdleRamMb} MB</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            من أصل {config.ramGb} GB مثبّتة
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">تحديثات مايكروسوفت</div>
          <div className="mt-1.5 flex items-center gap-2 text-lg font-bold font-display text-slate-900 dark:text-slate-100">
            {metrics.updateSafe ? (
              <>
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>مدعومة بالكامل</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                <span>مخصصة</span>
              </>
            )}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            حتى {metrics.edition.updateUntil}
          </div>
        </div>
      </section>

      {/* Section 1: Edition Selection */}
      <section className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pt-6">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              1. اختيار نسخة ويندوز 10 الأساسية
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              نعتمد فقط على نسخ ويندوز 10 الرسمية النظيفة لأن جهاز Toshiba L735 لا يدعم متطلبات ويندوز 11 الرسمية.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EDITIONS.map((ed) => {
            const selected = config.edition === ed.id;
            return (
              <button
                key={ed.id}
                type="button"
                onClick={() => onChange({ ...config, edition: ed.id })}
                className={`text-right p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  selected
                    ? 'border-sky-700 dark:border-sky-400 bg-sky-50/60 dark:bg-sky-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-sky-700 dark:text-sky-400">
                      {ed.recommended ? 'موصى به للتوشيبا' : ed.shortName}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      تحديثات: {ed.updateUntil}
                    </span>
                  </div>
                  <div className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 text-right" dir="ltr">
                    {ed.name}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {ed.recommendation}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums pt-3 border-t border-slate-200/70 dark:border-slate-800">
                  <span>الأساس: {ed.baseIsoGb} GB</span>
                  <span aria-hidden="true">·</span>
                  <span>رام خمول: {ed.baseIdleRamMb} MB</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Hardware & Project Settings */}
      <section className="space-y-5 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            2. إعدادات Toshiba L735 وقرص Crucial 480GB SSD
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            تُحقَن هذه القيم مباشرة داخل ملف <code className="font-mono text-xs" dir="ltr">build-win10-lite.ps1</code> و <code className="font-mono text-xs" dir="ltr">post-install-toshiba.ps1</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">اسم المشروع / ملف ISO</span>
            <input
              type="text"
              dir="ltr"
              value={config.projectName}
              onChange={(e) => onChange({ ...config, projectName: e.target.value.replace(/[^a-zA-Z0-9-_]/g, '-') || 'win10-lite' })}
              className="w-full px-3 py-2 text-sm font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">اسم المستخدم المحلي</span>
            <input
              type="text"
              dir="ltr"
              value={config.username}
              onChange={(e) => onChange({ ...config, username: e.target.value.slice(0, 20) || 'Owner' })}
              className="w-full px-3 py-2 text-sm font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">وضع الإقلاع (Boot Mode)</span>
            <select
              value={config.bootMode}
              onChange={(e) => onChange({ ...config, bootMode: e.target.value as BootMode })}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              <option value="bios-mbr">Legacy BIOS / MBR فقط (مطابق لجهازك)</option>
              <option value="dual-bios-uefi">ثنائي BIOS + UEFI</option>
              <option value="uefi-gpt">UEFI / GPT فقط (لن يقلع على Legacy BIOS)</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">الرام الموجودة باللابتوب</span>
            <select
              value={config.ramGb}
              onChange={(e) => onChange({ ...config, ramGb: Number(e.target.value) as RamOption })}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600 tabular-nums"
            >
              <option value={4}>4 GB DDR3</option>
              <option value={6}>6 GB DDR3</option>
              <option value={8}>8 GB DDR3 (الحد الأقصى القياسي)</option>
              <option value={16}>16 GB DDR3</option>
            </select>
          </label>
        </div>

        {/* Compression segmented control + core protection switches */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-5 space-y-2">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">نوع ضغط ملف التثبيت</span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg">
              {([
                { id: 'recovery-esd', label: 'ESD الأصغر' },
                { id: 'max-lzx', label: 'WIM LZX' },
                { id: 'fast-wim', label: 'بناء سريع' },
              ] as { id: CompressionMode; label: string }[]).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...config, compression: opt.id })}
                  className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    config.compression === opt.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                key: 'keepWindowsUpdate' as const,
                title: 'حماية تحديثات مايكروسوفت',
                desc: 'إبقاء Windows Update و Servicing Stack نشطة.',
              },
              {
                key: 'keepDefender' as const,
                title: 'إبقاء Windows Defender',
                desc: 'حماية مدمجة بدون الحاجة لمضاد فيروسات ثقيل.',
              },
              {
                key: 'toshibaSsdOptimize' as const,
                title: 'تحسينات Crucial 480GB SSD',
                desc: 'تفعيل TRIM وضبط Pagefile وتقليل الكتابات.',
              },
              {
                key: 'enableCompactOs' as const,
                title: 'تفعيل ضغط CompactOS',
                desc: 'يوفر ~2GB إضافية على القرص بأداء ممتاز على i5.',
              },
              {
                key: 'injectAhciHooks' as const,
                title: 'تفعيل storahci وتجهيز الدرايفرات',
                desc: 'يضمن إقلاع SSD بسلاسة ويحقن مجلد drivers.',
              },
              {
                key: 'enableArabicPack' as const,
                title: 'كيبورد عربي/إنجليزي جاهز',
                desc: 'إضافة تخطيط العربية تلقائياً داخل autounattend.',
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start gap-3 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={config[item.key]}
                  onChange={(e) => onChange({ ...config, [item.key]: e.target.checked })}
                  className="mt-1 h-4 w-4 accent-sky-700 rounded shrink-0 cursor-pointer"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.title}
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {item.desc}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Skydive & WSL + Lightweight Linux */}
      <section className="space-y-5 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            3. دمج Skydive الخفيف وبيئة WSL مع Linux صغير
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            يُجهّز سكربت التثبيت الأول كلاً من بديل Skydive الخفيف وتوزيعة Linux المصغّرة تلقائياً دون نفخ حجم ملف ISO.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* WSL & Linux */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">
                WSL وبيئة Linux الخفيفة
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {config.wslVersion === 'wsl1' ? 'الأخف لـ Sandy Bridge' : config.wslVersion === 'wsl2' ? 'مع حد ذاكرة تلقائي' : 'معطل'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800/70 rounded-lg">
              {([
                { id: 'wsl1', label: 'WSL 1 (موصى به)' },
                { id: 'wsl2', label: 'WSL 2' },
                { id: 'none', label: 'بدون WSL' },
              ] as { id: WslVersion; label: string }[]).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...config, wslVersion: opt.id })}
                  className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    config.wslVersion === opt.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {config.wslVersion !== 'none' && (
              <div className="space-y-3 pt-1">
                {LINUX_DISTROS.map((distro) => {
                  const active = config.linuxDistro === distro.id;
                  return (
                    <button
                      key={distro.id}
                      type="button"
                      onClick={() => onChange({ ...config, linuxDistro: distro.id })}
                      className={`w-full text-right p-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-sky-700 dark:border-sky-400 bg-sky-50/50 dark:bg-sky-950/30'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100" dir="ltr">
                          {distro.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums" dir="ltr">
                          ~{distro.rootfsMb} MB · {distro.pkgManager}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {distro.summary}
                      </p>
                    </button>
                  );
                })}

                <label className="flex items-center gap-2.5 pt-1 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.installLinuxDevTools}
                    onChange={(e) => onChange({ ...config, installLinuxDevTools: e.target.checked })}
                    className="h-4 w-4 accent-sky-700 rounded cursor-pointer"
                  />
                  <span>تثبيت أدوات سطر الأوامر الخفيفة تلقائياً (git, curl, htop, tmux, nano)</span>
                </label>
              </div>
            )}
          </div>

          {/* Skydive Lightweight Agent */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">
                وكيل Skydive الخفيف
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                بدائل مفتوحة بدون Electron
              </span>
            </div>

            <div className="space-y-3">
              {([
                {
                  id: 'deskdive',
                  name: 'DeskDive (Rust Native)',
                  meta: '< 25 MB · أسرع خيار',
                  desc: 'بديل خفيف جداً مكتوب بلغة Rust، لا يستهلك ذاكرة المعالج i5 الجيل الثاني ويعمل بسرعة استجابة عالية.',
                },
                {
                  id: 'openskydive',
                  name: 'OpenSkydive-Windows',
                  meta: 'Zero-dep · محلي',
                  desc: 'مشروع مفتوح المصدر مخصص لويندوز يعمل محلياً مع OCR مدمج ودعم نماذج متعددة.',
                },
                {
                  id: 'none',
                  name: 'تخطي التثبيت الآن',
                  meta: 'يمكن إضافته لاحقاً',
                  desc: 'يبقي حجم النظام عند الحد الأدنى ويترك سكربت فارغ يمكنك تفعيله متى شئت.',
                },
              ] as { id: SkydiveMode; name: string; meta: string; desc: string }[]).map((opt) => {
                const active = config.skydiveMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...config, skydiveMode: opt.id })}
                    className={`w-full text-right p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-700 dark:border-sky-400 bg-sky-50/50 dark:bg-sky-950/30'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100" dir="ltr">
                        {opt.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {opt.meta}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Modular Debloat Checklist */}
      <section className="space-y-5 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            4. وحدات التخفيف والتنظيف (مع بيان التوافق مع التحديثات)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            اختر فقط ما يناسب استخدامك؛ كل خيار يعدّل مباشرة أوامر DISM والريجستري وحجم النسخة التقديري.
          </p>
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
          {categories.map((cat) => {
            const mods = DEBLOAT_MODULES.filter((m) => m.category === cat);
            return (
              <div key={cat} className="p-5 space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {CATEGORY_LABELS[cat]}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mods.map((mod) => {
                    const checked = Boolean(config.enabledModules[mod.id]);
                    return (
                      <label
                        key={mod.id}
                        className="flex items-start gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleModule(mod.id)}
                          className="mt-1 h-4 w-4 accent-sky-700 rounded shrink-0 cursor-pointer"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                              {mod.label}
                            </span>
                            {!mod.safeForUpdates && (
                              <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                                يمنع التراجع عن التحديثات
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                            {mod.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-slate-400 tabular-nums">
                            {mod.savedIsoMb > 0 && <span dir="ltr">-{mod.savedIsoMb} MB ISO</span>}
                            {mod.savedDiskMb > 0 && (
                              <>
                                {mod.savedIsoMb > 0 && <span aria-hidden="true">·</span>}
                                <span dir="ltr">-{(mod.savedDiskMb / 1024).toFixed(1)} GB قرص</span>
                              </>
                            )}
                            {mod.savedRamMb > 0 && (
                              <>
                                {(mod.savedIsoMb > 0 || mod.savedDiskMb > 0) && <span aria-hidden="true">·</span>}
                                <span dir="ltr">-{mod.savedRamMb} MB رام</span>
                              </>
                            )}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Next-Step Strip */}
      <section className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          تم تحديث جميع السكربتات وملف GitHub Actions تلقائياً بناءً على اختياراتك الحالية.
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenScripts}
            className="px-4 py-2 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-600 text-slate-900 dark:text-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            استعراض السكربتات
          </button>
          <button
            type="button"
            onClick={onOpenWorkflow}
            className="px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            فحص ملف GitHub Actions
          </button>
        </div>
      </section>
    </div>
  );
}
