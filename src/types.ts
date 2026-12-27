export type EditionId = 'iot-ltsc-2021' | 'ltsc-2021' | 'pro-22h2';
export type BootMode = 'bios-mbr' | 'dual-bios-uefi' | 'uefi-gpt';
export type CompressionMode = 'recovery-esd' | 'max-lzx' | 'fast-wim';
export type WslVersion = 'wsl1' | 'wsl2' | 'none';
export type LinuxDistroId = 'alpine-3.20' | 'debian-12' | 'ubuntu-24.04';
export type SkydiveMode = 'openskydive' | 'deskdive' | 'none';
export type RamOption = 4 | 6 | 8 | 16;
export type ActiveTab = 'builder' | 'scripts' | 'workflow' | 'repos';
export type RepoCategory = 'all' | 'debloat' | 'skydive' | 'linux-wsl' | 'drivers';

export interface DebloatModule {
  id: string;
  label: string;
  description: string;
  category: 'apps' | 'services' | 'privacy' | 'storage';
  savedIsoMb: number;
  savedDiskMb: number;
  savedRamMb: number;
  safeForUpdates: boolean;
  defaultEnabled: boolean;
}

export interface EditionSpec {
  id: EditionId;
  name: string;
  shortName: string;
  updateUntil: string;
  baseIsoGb: number;
  baseDiskGb: number;
  baseIdleRamMb: number;
  recommendation: string;
  imageIndexHint: string;
  recommended: boolean;
}

export interface LinuxDistroSpec {
  id: LinuxDistroId;
  name: string;
  rootfsMb: number;
  ramIdleMb: number;
  pkgManager: string;
  rootfsUrl: string;
  wslImportName: string;
  summary: string;
}

export interface WorkflowConfig {
  triggerPush: boolean;
  triggerDispatch: boolean;
  triggerWeekly: boolean;
  qemuBootMode: 'bios-mbr' | 'uefi';
  qemuMemoryMb: 2048 | 4096;
  qemuTimeoutSec: 90 | 150 | 240;
  captureScreenshot: boolean;
  isoSecretName: string;
  enableWindowsBuildJob: boolean;
  autoFetchOfficialFido: boolean;
}

export interface BuildConfig {
  projectName: string;
  username: string;
  edition: EditionId;
  bootMode: BootMode;
  compression: CompressionMode;
  ramGb: RamOption;
  keepWindowsUpdate: boolean;
  keepDefender: boolean;
  keepStore: boolean;
  enableArabicPack: boolean;
  toshibaSsdOptimize: boolean;
  enableCompactOs: boolean;
  injectAhciHooks: boolean;
  enabledModules: Record<string, boolean>;
  wslVersion: WslVersion;
  linuxDistro: LinuxDistroId;
  installLinuxDevTools: boolean;
  skydiveMode: SkydiveMode;
  workflow: WorkflowConfig;
}

export interface GeneratedFile {
  path: string;
  name: string;
  language: 'powershell' | 'xml' | 'yaml' | 'markdown';
  summary: string;
  content: string;
}

export interface UpstreamRepo {
  id: string;
  name: string;
  owner: string;
  url: string;
  category: Exclude<RepoCategory, 'all'>;
  license: string;
  role: string;
  updateSafety: 'آمن للتحديثات' | 'انتقائي' | 'تطبيق خارجي';
  highlight: string;
}

export interface ValidationCheck {
  id: string;
  title: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}
