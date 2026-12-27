import { ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { UPSTREAM_REPOS } from '../data/presets';
import type { RepoCategory } from '../types';

const FILTER_TABS: { id: RepoCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'debloat', label: 'تخفيف ويندوز' },
  { id: 'skydive', label: 'سكاي دايف' },
  { id: 'linux-wsl', label: 'لينكس و WSL' },
  { id: 'drivers', label: 'درايفرات توشيبا' },
];

export function ReposView() {
  const [category, setCategory] = useState<RepoCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return UPSTREAM_REPOS.filter((repo) => {
      const matchCat = category === 'all' || repo.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.owner.toLowerCase().includes(q) ||
        repo.role.toLowerCase().includes(q) ||
        repo.highlight.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          المشاريع والمصادر مفتوحة المصدر المعتمدة
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          بدل إعادة اختراع العجلة، تجمع هذه الحزمة أفضل الممارسات من مستودعات GitHub معروفة ومجربة لـ Windows 10 Lite وبدائل Skydive الخفيفة وبيئة WSL مع Alpine Linux.
        </p>
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg overflow-x-auto">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === tab.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم المشروع أو الوظيفة..."
            aria-label="بحث في المستودعات"
            className="w-full pr-9 pl-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600"
          />
        </div>
      </div>

      {/* Clean directory table */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            لا توجد مستودعات مطابقة لبحثك الحالي.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="mt-3 px-4 py-2 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            إعادة ضبط البحث
          </button>
        </div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <th className="py-3 px-4 whitespace-nowrap">المشروع والمالك</th>
                  <th className="py-3 px-4 whitespace-nowrap">دوره في البناء</th>
                  <th className="py-3 px-4 whitespace-nowrap">أمان التحديثات</th>
                  <th className="py-3 px-4 whitespace-nowrap">الرخصة</th>
                  <th className="py-3 px-4 whitespace-nowrap">الرابط</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filtered.map((repo) => (
                  <tr
                    key={repo.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-4 px-4 align-top min-w-[190px]">
                      <div className="font-mono font-medium text-slate-900 dark:text-slate-100" dir="ltr">
                        {repo.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono" dir="ltr">
                        {repo.owner}
                      </div>
                    </td>
                    <td className="py-4 px-4 align-top max-w-md">
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                        {repo.role}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {repo.highlight}
                      </p>
                    </td>
                    <td className="py-4 px-4 align-top whitespace-nowrap text-xs font-medium text-slate-700 dark:text-slate-300">
                      {repo.updateSafety}
                    </td>
                    <td className="py-4 px-4 align-top whitespace-nowrap text-xs font-mono text-slate-500 dark:text-slate-400" dir="ltr">
                      {repo.license}
                    </td>
                    <td className="py-4 px-4 align-top whitespace-nowrap">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                      >
                        <span>فتح GitHub</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Crucial note about Windows 10 LTSC vs tiny10 */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
        <div className="space-y-1.5">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100">
            لماذا نفضل IoT LTSC 2021 على تعديل نسخة عادية؟
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            نسخ tiny10 المعدّلة بعنف تحذف أحياناً مكونات WinSxS فتتوقف تحديثات مايكروسوفت نهائياً. أما البدء بنسخة Windows 10 IoT Enterprise LTSC 2021 الرسمية وتخفيفها بشكل آمن فيعطيك حجماً صغيراً واستقراراً تاماً مع تحديثات أمان رسمية حتى عام 2032.
          </p>
        </div>
        <div className="space-y-1.5">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100">
            ملاحظة حول Skydive على أجهزة الجيل الثاني
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            البديل الرسمي المكتوب بـ Electron ثقيل على معالج Core i5-2410M/2430M. لذلك وفّرنا خياري DeskDive (مبني بـ Rust وحجمه أقل من 25MB) و OpenSkydive-Windows الخفيف مع إمكانية تشغيل بيئة Linux صغيرة بجانبهم عبر WSL.
          </p>
        </div>
      </div>
    </div>
  );
}
