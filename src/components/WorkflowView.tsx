import { AlertTriangle, CheckCircle2, Play, XCircle } from 'lucide-react';
import { useState } from 'react';
import { runConfigValidation } from '../generators/scriptsGenerator';
import type { BuildConfig, GeneratedFile } from '../types';
import { CodePane } from './CodePane';

interface WorkflowViewProps {
  config: BuildConfig;
  workflowFile: GeneratedFile;
  onChange: (next: BuildConfig) => void;
}

export function WorkflowView({ config, workflowFile, onChange }: WorkflowViewProps) {
  const [showChecked, setShowChecked] = useState(true);
  const checks = runConfigValidation(config);
  const wf = config.workflow;

  const updateWf = (patch: Partial<BuildConfig['workflow']>) => {
    onChange({ ...config, workflow: { ...wf, ...patch } });
  };

  const passCount = checks.filter((c) => c.status === 'pass').length;
  const warnCount = checks.filter((c) => c.status === 'warn').length;
  const failCount = checks.filter((c) => c.status === 'fail').length;

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          سير عمل اختبار ويندوز على GitHub Actions
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          ملف <code className="font-mono text-xs" dir="ltr">.github/workflows/build-and-test-win10.yml</code> يفحص صحة السكربتات و <code className="font-mono text-xs" dir="ltr">autounattend.xml</code>، ويبني النسخة عبر runner ويندوز عند إرسال رابط ISO رسمي، ثم يختبر إقلاعها داخل محاكي QEMU بوضع مطابق لجهاز Toshiba L735.
        </p>
      </div>

      {/* Controls + Validation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Workflow Parameters */}
        <section className="lg:col-span-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-5">
          <h2 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">
            إعدادات ملف .yml
          </h2>

          <div className="space-y-2.5">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400 block">
              مشغّلات التشغيل (Triggers)
            </span>
            <label className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={wf.triggerPush}
                onChange={(e) => updateWf({ triggerPush: e.target.checked })}
                className="h-4 w-4 accent-sky-700 rounded cursor-pointer"
              />
              <span>عند كل Push أو Pull Request</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={wf.triggerDispatch}
                onChange={(e) => updateWf({ triggerDispatch: e.target.checked })}
                className="h-4 w-4 accent-sky-700 rounded cursor-pointer"
              />
              <span>تشغيل يدوي (workflow_dispatch) مع رابط ISO</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={wf.triggerWeekly}
                onChange={(e) => updateWf({ triggerWeekly: e.target.checked })}
                className="h-4 w-4 accent-sky-700 rounded cursor-pointer"
              />
              <span>فحص أسبوعي تلقائي (كل إثنين)</span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">وضع إقلاع QEMU</span>
              <select
                value={wf.qemuBootMode}
                onChange={(e) => updateWf({ qemuBootMode: e.target.value as 'bios-mbr' | 'uefi' })}
                className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="bios-mbr">Legacy BIOS (Toshiba L735)</option>
                <option value="uefi">UEFI (OVMF)</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">ذاكرة اختبار QEMU</span>
              <select
                value={wf.qemuMemoryMb}
                onChange={(e) => updateWf({ qemuMemoryMb: Number(e.target.value) as 2048 | 4096 })}
                className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600 tabular-nums"
              >
                <option value={2048}>2048 MB (سريع)</option>
                <option value={4096}>4096 MB (أقرب للواقع)</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">مهلة الاختبار</span>
              <select
                value={wf.qemuTimeoutSec}
                onChange={(e) => updateWf({ qemuTimeoutSec: Number(e.target.value) as 90 | 150 | 240 })}
                className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600 tabular-nums"
              >
                <option value={90}>90 ثانية</option>
                <option value={150}>150 ثانية</option>
                <option value={240}>240 ثانية</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">اسم Secret للـ ISO</span>
              <input
                type="text"
                dir="ltr"
                value={wf.isoSecretName}
                onChange={(e) => updateWf({ isoSecretName: e.target.value.replace(/[^A-Z0-9_]/g, '') || 'WIN10_ISO_URL' })}
                className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </label>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
            <label className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={wf.enableWindowsBuildJob}
                onChange={(e) => updateWf({ enableWindowsBuildJob: e.target.checked })}
                className="h-4 w-4 accent-sky-700 rounded cursor-pointer"
              />
              <span>تضمين مرحلة البناء الفعلي على windows-latest</span>
            </label>
            <label className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={wf.autoFetchOfficialFido}
                onChange={(e) => updateWf({ autoFetchOfficialFido: e.target.checked })}
                className="mt-1 h-4 w-4 accent-sky-700 rounded cursor-pointer shrink-0"
              />
              <span>
                <span className="block">جلب Windows 10 الرسمي تلقائياً عبر Fido</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  عند ترك رابط Secret فارغاً، يحاول Workflow تنزيل Windows 10 22H2 الرسمي من مايكروسوفت عبر pbatard/Fido (أما LTSC فيتطلب رابطك الرسمي في Secret).
                </span>
              </span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={wf.captureScreenshot}
                onChange={(e) => updateWf({ captureScreenshot: e.target.checked })}
                className="h-4 w-4 accent-sky-700 rounded cursor-pointer"
              />
              <span>التقاط لقطة شاشة لإقلاع QEMU ورفعها كـ Artifact</span>
            </label>
          </div>
        </section>

        {/* Real Pre-flight Config Validator */}
        <section className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">
                فحص الجاهزية قبل الرفع إلى GitHub
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                <span>{passCount} ناجح</span>
                <span aria-hidden="true">·</span>
                <span>{warnCount} تنبيه</span>
                <span aria-hidden="true">·</span>
                <span>{failCount} خطأ</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowChecked(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>إعادة الفحص</span>
            </button>
          </div>

          {showChecked && (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {checks.map((chk) => (
                <div key={chk.id} className="px-5 py-3.5 flex items-start gap-3">
                  {chk.status === 'pass' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                  ) : chk.status === 'warn' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {chk.title}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {chk.status === 'pass' ? 'متوافق' : chk.status === 'warn' ? 'تنبيه' : 'يحتاج تعديل'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {chk.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Live Workflow Pipeline Summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1">
          <div className="text-xs text-sky-700 dark:text-sky-400 font-medium">01. الفحص السريع (ubuntu-latest)</div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            يدقق صيغة <code dir="ltr">autounattend.xml</code> ويفحص جميع سكربتات PowerShell عبر Parser الرسمي ويتأكد من بقاء تحديثات مايكروسوفت و SATA AHCI.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1">
          <div className="text-xs text-sky-700 dark:text-sky-400 font-medium">02. جلب المصدر والبناء (windows-latest)</div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            عند التشغيل اليدوي يجلب النسخة الرسمية من <code dir="ltr">{wf.isoSecretName}</code> أو تلقائياً عبر <code dir="ltr">pbatard/Fido</code>، ثم يشغل DISM و oscdimg ويرفع الـ ISO وبصمة SHA256.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1">
          <div className="text-xs text-sky-700 dark:text-sky-400 font-medium">03. اختبار الإقلاع (QEMU)</div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            يفحص جدول إقلاع El Torito عبر <code dir="ltr">xorriso</code> ثم يقلع النسخة على قرص افتراضي 24GB مع التقاط لقطة شاشة لتتأكد أنها تعمل قبل الحرق.
          </p>
        </div>
      </section>

      {/* Generated YAML Code Pane */}
      <CodePane file={workflowFile} maxHeightClass="max-h-[700px]" />
    </div>
  );
}
