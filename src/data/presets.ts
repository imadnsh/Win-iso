import type {
  BuildConfig,
  DebloatModule,
  EditionSpec,
  LinuxDistroSpec,
  UpstreamRepo,
} from '../types';

export const HARDWARE_PROFILE = {
  model: 'Toshiba Satellite L735 / T11',
  cpu: 'Intel Core i5 2nd Gen (Sandy Bridge · i5-2410M / i5-2430M)',
  chipset: 'Mobile Intel HM65 Express',
  gpu: 'Intel HD Graphics 3000 (WDDM Legacy)',
  storage: 'Crucial 480GB 2.5" SATA SSD (AHCI)',
  firmware: 'Legacy BIOS / MBR فقط (بدون UEFI · بدون Secure Boot)',
  biosKey: 'F2',
  bootMenuKey: 'F12',
};

export const EDITIONS: EditionSpec[] = [
  {
    id: 'iot-ltsc-2021',
    name: 'Windows 10 IoT Enterprise LTSC 2021',
    shortName: 'IoT LTSC 2021',
    updateUntil: 'يناير 2032',
    baseIsoGb: 4.35,
    baseDiskGb: 11.8,
    baseIdleRamMb: 1150,
    recommendation:
      'الخيار الأفضل على الإطلاق للابتوب L735: خالية من البرامج الزائدة رسمياً، أخف استهلاك للذاكرة، وتصلك تحديثات أمان مايكروسوفت الرسمية حتى 2032.',
    imageIndexHint: 'Windows 10 IoT Enterprise LTSC',
    recommended: true,
  },
  {
    id: 'ltsc-2021',
    name: 'Windows 10 Enterprise LTSC 2021',
    shortName: 'LTSC 2021',
    updateUntil: 'يناير 2027',
    baseIsoGb: 4.45,
    baseDiskGb: 12.4,
    baseIdleRamMb: 1220,
    recommendation:
      'نسخة نظيفة ومستقرة للشركات والأعمال اليومية بدون متجر وتطبيقات استهلاكية، ومناسبة للترقية لاحقاً إلى مفتاح IoT.',
    imageIndexHint: 'Windows 10 Enterprise LTSC',
    recommended: false,
  },
  {
    id: 'pro-22h2',
    name: 'Windows 10 Pro 22H2 (Build 19045)',
    shortName: 'Pro 22H2',
    updateUntil: 'تمديد ESU',
    baseIsoGb: 5.45,
    baseDiskGb: 17.5,
    baseIdleRamMb: 1680,
    recommendation:
      'مفيدة فقط إذا كنت تملك مفتاح Windows 10 Pro وتريد إبقاء متجر مايكروسوفت؛ تحتاج خطوات تنظيف أكثر للوصول لحجم خفيف.',
    imageIndexHint: 'Windows 10 Pro',
    recommended: false,
  },
];

export const DEBLOAT_MODULES: DebloatModule[] = [
  {
    id: 'remove-uwp-bloat',
    label: 'إزالة تطبيقات UWP الاستهلاكية',
    description: 'حذف Xbox و Cortana و Solitaire و Bing News/Weather و Mixed Reality و 3D Viewer بأمان عبر DISM.',
    category: 'apps',
    savedIsoMb: 420,
    savedDiskMb: 1450,
    savedRamMb: 160,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'remove-onedrive-teams',
    label: 'إزالة OneDrive و Teams و People',
    description: 'إيقاف مزامنة OneDrive التلقائية وإزالة حزم الإعلانات والاقتراحات من شريط المهام وقائمة ابدأ.',
    category: 'apps',
    savedIsoMb: 185,
    savedDiskMb: 540,
    savedRamMb: 145,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'disable-edge-bg',
    label: 'تخفيف Edge أو إزالة التشغيل بالخلفية',
    description: 'منع Edge من العمل المسبق بالخلفية واستهلاك رام عند الإقلاع مع إبقاء WebView2 متاحاً للتطبيقات.',
    category: 'apps',
    savedIsoMb: 90,
    savedDiskMb: 380,
    savedRamMb: 180,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'disable-telemetry-tasks',
    label: 'إيقاف التتبع والمهام المجدولة الثقيلة',
    description: 'ضبط AllowTelemetry على الحد الأدنى وتعطيل DiagTrack و dmwappushservice دون كسر Windows Update.',
    category: 'privacy',
    savedIsoMb: 0,
    savedDiskMb: 120,
    savedRamMb: 95,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'disable-sysmain-search',
    label: 'ضبط SysMain وفهرسة البحث للـ SSD',
    description: 'تعطيل Superfetch/SysMain غير الضروري مع أقراص Crucial SSD وتقليل كتابات الخلفية لحماية عمر القرص.',
    category: 'services',
    savedIsoMb: 0,
    savedDiskMb: 350,
    savedRamMb: 140,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'disable-legacy-fax-xps',
    label: 'حذف ميزات Fax و XPS و Media Legacy',
    description: 'إلغاء تفعيل PrintToXPS و FaxServicesClientPackage و WorkFolders من حزم Windows Capabilities.',
    category: 'services',
    savedIsoMb: 110,
    savedDiskMb: 410,
    savedRamMb: 25,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'disable-hibernation',
    label: 'تعطيل ملف الإسبات hiberfil.sys',
    description: 'يوفر فوراً مساحة 3 إلى 6 جيجابايت على Crucial 480GB ويمنع دورات الكتابة المتكررة عند الإغلاق.',
    category: 'storage',
    savedIsoMb: 0,
    savedDiskMb: 3200,
    savedRamMb: 0,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'cleanup-winsxs-safe',
    label: 'تنظيف WinSxS الآمن (StartComponentCleanup)',
    description: 'ينظف الحزم القديمة فقط دون حذف Servicing Stack حتى تبقى تحديثات مايكروسوفت التراكمية سليمة 100%.',
    category: 'storage',
    savedIsoMb: 260,
    savedDiskMb: 1100,
    savedRamMb: 0,
    safeForUpdates: true,
    defaultEnabled: true,
  },
  {
    id: 'strip-winsxs-extreme',
    label: 'تنظيف قسري مع ResetBase (حجم أصغر جداً)',
    description: 'يصغر الـ ISO أكثر لكنه يمنع التراجع عن التحديثات المثبتة مسبقاً — يُترك مطفأ افتراضياً للأمان.',
    category: 'storage',
    savedIsoMb: 380,
    savedDiskMb: 920,
    savedRamMb: 0,
    safeForUpdates: false,
    defaultEnabled: false,
  },
  {
    id: 'visual-effects-lite',
    label: 'تبسيط تأثيرات الواجهة لـ Intel HD 3000',
    description: 'تخفيف الشفافية والأنيميشن الثقيل مع إبقاء ClearType وحواف الخطوط واضحة وسلسة.',
    category: 'services',
    savedIsoMb: 0,
    savedDiskMb: 0,
    savedRamMb: 65,
    safeForUpdates: true,
    defaultEnabled: true,
  },
];

export const LINUX_DISTROS: LinuxDistroSpec[] = [
  {
    id: 'alpine-3.20',
    name: 'Alpine Linux 3.20 Minimal',
    rootfsMb: 6,
    ramIdleMb: 45,
    pkgManager: 'apk',
    rootfsUrl: 'https://dl-cdn.alpinelinux.org/alpine/v3.20/releases/x86_64/alpine-minirootfs-3.20.3-x86_64.tar.gz',
    wslImportName: 'AlpineLite',
    summary: 'أخف توزيعة لينكس عملية (حوالي 6 ميجابايت فقط)، مثالية لمحاكاة السيرفرات السريعة والسكربتات اليومية.',
  },
  {
    id: 'debian-12',
    name: 'Debian 12 Bookworm Minimal',
    rootfsMb: 118,
    ramIdleMb: 95,
    pkgManager: 'apt',
    rootfsUrl: 'https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-nocloud-amd64.tar.xz',
    wslImportName: 'DebianLite',
    summary: 'توازن ممتاز بين الحجم الصغير والتوافق الكامل مع حزم المطورين وأدوات بايثون و Node.js.',
  },
  {
    id: 'ubuntu-24.04',
    name: 'Ubuntu 24.04 LTS Minimal',
    rootfsMb: 210,
    ramIdleMb: 140,
    pkgManager: 'apt',
    rootfsUrl: 'https://cloud-images.ubuntu.com/minimal/releases/noble/release/ubuntu-24.04-minimal-cloudimg-amd64-root.tar.xz',
    wslImportName: 'UbuntuLite',
    summary: 'خيار شائع وسهل للمبتدئين في أوامر لينكس لكنه أكبر قليلاً من Alpine و Debian.',
  },
];

export const UPSTREAM_REPOS: UpstreamRepo[] = [
  {
    id: 'tiny10',
    name: 'tiny10 / tiny11builder',
    owner: 'ntdevlabs',
    url: 'https://github.com/ntdevlabs/tiny11builder',
    category: 'debloat',
    license: 'MIT',
    role: 'المرجع الأساسي لفكرة إزالة حزم DISM وبناء ISO بوتابل بضغط ESD/LZX.',
    updateSafety: 'انتقائي',
    highlight: 'الأصل الذي بُني عليه منطق build-win10-lite.ps1 مع تعديلات إبقاء Servicing Stack لويندوز 10.',
  },
  {
    id: 'winutil',
    name: 'winutil',
    owner: 'ChrisTitusTech',
    url: 'https://github.com/ChrisTitusTech/winutil',
    category: 'debloat',
    license: 'MIT',
    role: 'مرجع ضبط الخدمات وتحديثات الأمان بعد التثبيت (Tweaks & Update Policies).',
    updateSafety: 'آمن للتحديثات',
    highlight: 'ممتاز لتطبيق خيارات التحديث الأمني فقط (Security Updates Only) وتخفيف التتبع بأمان.',
  },
  {
    id: 'openskydive',
    name: 'OpenSkydive-Windows',
    owner: 'cyanseek',
    url: 'https://github.com/cyanseek/OpenSkydive-Windows',
    category: 'skydive',
    license: 'MIT',
    role: 'بديل خفيف ومفتوح المصدر لـ Skydive يعمل محلياً على ويندوز بدون اعتماديات ثقيلة.',
    updateSafety: 'تطبيق خارجي',
    highlight: 'يدعم العمل المحلي مع OCR خفيف وبدائل نماذج متعددة باستهلاك رام منخفض.',
  },
  {
    id: 'deskdive',
    name: 'DeskDive',
    owner: 'lymvista',
    url: 'https://github.com/lymvista/DeskDive',
    category: 'skydive',
    license: 'Apache-2.0',
    role: 'بديل Skydive مبني بلغة Rust بحجم أقل من 25 ميجابايت بدون Electron.',
    updateSafety: 'تطبيق خارجي',
    highlight: 'مناسب جداً لمعالج Core i5 الجيل الثاني لأن استهلاكه للذاكرة والمعالج ضئيل جداً.',
  },
  {
    id: 'wsl-official',
    name: 'WSL (Windows Subsystem for Linux)',
    owner: 'microsoft',
    url: 'https://github.com/microsoft/WSL',
    category: 'linux-wsl',
    license: 'MIT',
    role: 'النظام الرسمي لتشغيل لينكس مباشرة داخل ويندوز 10 (WSL1 و WSL2).',
    updateSafety: 'آمن للتحديثات',
    highlight: 'على أجهزة Sandy Bridge يُفضّل البدء بـ WSL1 لخفته القصوى ودعمه الفوري دون تعقيد Hyper-V.',
  },
  {
    id: 'alpine-wsl',
    name: 'Alpine Linux Minirootfs',
    owner: 'alpinelinux',
    url: 'https://alpinelinux.org/downloads/',
    category: 'linux-wsl',
    license: 'MIT / GPL',
    role: 'صورة لينكس الرسمية المصغّرة بحجم ~6MB للاستيراد المباشر عبر wsl --import.',
    updateSafety: 'آمن للتحديثات',
    highlight: 'أسرع بيئة Linux يمكن دمجها مع نسخة Windows 10 Lite بدون زيادة تذكر في الحجم.',
  },
  {
    id: 'fido',
    name: 'Fido (Official ISO Fetcher)',
    owner: 'pbatard',
    url: 'https://github.com/pbatard/Fido',
    category: 'debloat',
    license: 'GPL-3.0',
    role: 'سكربت رسمي مفتوح المصدر من مطور Rufus لجلب رابط Windows 10 الأصلي مباشرة من خوادم مايكروسوفت.',
    updateSafety: 'آمن للتحديثات',
    highlight: 'يُستخدم تلقائياً داخل GitHub Actions عند عدم تمرير رابط ISO مخصص، ويجلب نسخة Windows 10 22H2 الرسمية.',
  },
  {
    id: 'intel-legacy',
    name: 'Intel HD 3000 & HM65 Notes',
    owner: 'Community / Dynabook',
    url: 'https://support.dynabook.com/',
    category: 'drivers',
    license: 'Vendor Driver',
    role: 'تحديثات التعريفات المستقرة لبطاقة Intel HD Graphics 3000 وشريحة HM65.',
    updateSafety: 'آمن للتحديثات',
    highlight: 'ويندوز 10 يتعرف تلقائياً على الصوت والشبكة، ويمكن تثبيت تعريف HD 3000 عبر Optional Updates.',
  },
];

export const DEFAULT_ENABLED_MODULES: Record<string, boolean> = DEBLOAT_MODULES.reduce(
  (acc, mod) => {
    acc[mod.id] = mod.defaultEnabled;
    return acc;
  },
  {} as Record<string, boolean>,
);

export const DEFAULT_CONFIG: BuildConfig = {
  projectName: 'win10-lite-toshiba-l735',
  username: 'Owner',
  edition: 'iot-ltsc-2021',
  bootMode: 'bios-mbr',
  compression: 'recovery-esd',
  ramGb: 8,
  keepWindowsUpdate: true,
  keepDefender: true,
  keepStore: false,
  enableArabicPack: true,
  toshibaSsdOptimize: true,
  enableCompactOs: true,
  injectAhciHooks: true,
  enabledModules: { ...DEFAULT_ENABLED_MODULES },
  wslVersion: 'wsl1',
  linuxDistro: 'alpine-3.20',
  installLinuxDevTools: true,
  skydiveMode: 'deskdive',
  workflow: {
    triggerPush: true,
    triggerDispatch: true,
    triggerWeekly: false,
    qemuBootMode: 'bios-mbr',
    qemuMemoryMb: 2048,
    qemuTimeoutSec: 150,
    captureScreenshot: true,
    isoSecretName: 'WIN10_ISO_URL',
    enableWindowsBuildJob: true,
    autoFetchOfficialFido: true,
  },
};

export function applyPreset(preset: 'toshiba-balanced' | 'ultra-small' | 'wsl-dev'): BuildConfig {
  if (preset === 'ultra-small') {
    return {
      ...DEFAULT_CONFIG,
      edition: 'iot-ltsc-2021',
      compression: 'recovery-esd',
      keepDefender: false,
      keepStore: false,
      enableCompactOs: true,
      wslVersion: 'wsl1',
      linuxDistro: 'alpine-3.20',
      installLinuxDevTools: false,
      skydiveMode: 'deskdive',
      enabledModules: {
        ...DEFAULT_ENABLED_MODULES,
        'strip-winsxs-extreme': false, // keep updates safe
      },
    };
  }
  if (preset === 'wsl-dev') {
    return {
      ...DEFAULT_CONFIG,
      edition: 'iot-ltsc-2021',
      bootMode: 'bios-mbr',
      compression: 'max-lzx',
      keepDefender: true,
      keepWindowsUpdate: true,
      wslVersion: 'wsl2',
      linuxDistro: 'debian-12',
      installLinuxDevTools: true,
      skydiveMode: 'openskydive',
      enabledModules: { ...DEFAULT_ENABLED_MODULES },
    };
  }
  return { ...DEFAULT_CONFIG, enabledModules: { ...DEFAULT_ENABLED_MODULES } };
}

export function calculateMetrics(config: BuildConfig) {
  const edition = EDITIONS.find((e) => e.id === config.edition) ?? EDITIONS[0];
  const distro = LINUX_DISTROS.find((d) => d.id === config.linuxDistro) ?? LINUX_DISTROS[0];

  let savedIsoMb = 0;
  let savedDiskMb = 0;
  let savedRamMb = 0;

  for (const mod of DEBLOAT_MODULES) {
    if (config.enabledModules[mod.id]) {
      savedIsoMb += mod.savedIsoMb;
      savedDiskMb += mod.savedDiskMb;
      savedRamMb += mod.savedRamMb;
    }
  }

  // Compression impact on ISO size
  const compressionFactor =
    config.compression === 'recovery-esd' ? 0.68 : config.compression === 'max-lzx' ? 0.78 : 0.94;

  // Store & Defender additions
  const defenderDiskGb = config.keepDefender ? 0.55 : 0;
  const defenderRamMb = config.keepDefender ? 115 : 0;
  const storeIsoGb = config.keepStore && config.edition !== 'pro-22h2' ? 0.18 : 0;
  const arabicIsoGb = config.enableArabicPack ? 0.22 : 0;
  const wslIsoGb = config.wslVersion !== 'none' ? distro.rootfsMb / 1024 + (config.installLinuxDevTools ? 0.08 : 0) : 0;
  const skydiveMb = config.skydiveMode === 'deskdive' ? 24 : config.skydiveMode === 'openskydive' ? 58 : 0;
  const skydiveRamMb = config.skydiveMode === 'deskdive' ? 35 : config.skydiveMode === 'openskydive' ? 85 : 0;

  // CompactOS shrinks Windows binaries on SSD by ~1.8GB–2.3GB
  const compactOsSavedGb = config.enableCompactOs ? 2.1 : 0;
  const ramHibernateAdjustment = config.enabledModules['disable-hibernation']
    ? (config.ramGb * 0.4) // approximate hiberfil saved relative to RAM
    : 0;

  const rawIsoGb = Math.max(2.1, edition.baseIsoGb - savedIsoMb / 1024);
  const estimatedIsoGb = Math.max(
    1.85,
    rawIsoGb * compressionFactor + storeIsoGb + arabicIsoGb + wslIsoGb + skydiveMb / 1024,
  );

  const estimatedDiskGb = Math.max(
    5.4,
    edition.baseDiskGb - savedDiskMb / 1024 - compactOsSavedGb - Math.max(0, ramHibernateAdjustment - 3.2) +
      defenderDiskGb +
      (config.wslVersion !== 'none' ? distro.rootfsMb / 1024 + (config.installLinuxDevTools ? 0.35 : 0.1) : 0) +
      skydiveMb / 1024,
  );

  const estimatedIdleRamMb = Math.max(
    680,
    edition.baseIdleRamMb - savedRamMb + defenderRamMb + (config.wslVersion !== 'none' ? Math.round(distro.ramIdleMb * 0.45) : 0) + skydiveRamMb - 115,
  );

  const freeSpaceOn480Gb = Math.max(0, 447 - estimatedDiskGb); // 480GB decimal ≈ 447 GiB usable

  return {
    edition,
    distro,
    estimatedIsoGb: Number(estimatedIsoGb.toFixed(2)),
    estimatedDiskGb: Number(estimatedDiskGb.toFixed(1)),
    estimatedIdleRamMb: Math.round(estimatedIdleRamMb),
    freeSpaceOn480Gb: Number(freeSpaceOn480Gb.toFixed(1)),
    updateSafe: config.keepWindowsUpdate && !config.enabledModules['strip-winsxs-extreme'],
  };
}
