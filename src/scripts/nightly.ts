interface NightlyInfo {
  date: string;
  commit: string;
  mb: string;
  time: number;
}

interface ZipAsset {
  name: string;
  size: number;
}

const STORAGE_KEY = 'nx-nightly';
const CACHE_MS = 10 * 60 * 1000;
const API_URL = 'https://api.github.com/repos/nxaevora/NXAevora-Nightly/releases/latest';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isNightlyInfo = (value: unknown): value is NightlyInfo => {
  if (!isRecord(value)) return false;
  return (
    typeof value.date === 'string' &&
    typeof value.commit === 'string' &&
    typeof value.mb === 'string' &&
    typeof value.time === 'number'
  );
};

const findZipAsset = (value: unknown): ZipAsset | undefined => {
  if (!Array.isArray(value)) return undefined;
  for (const item of value) {
    if (!isRecord(item)) continue;
    if (typeof item.name === 'string' && typeof item.size === 'number' && item.name.endsWith('.zip')) {
      return { name: item.name, size: item.size };
    }
  }
  return undefined;
};

const showNightly = (info: NightlyInfo): void => {
  const put = (name: 'title' | 'text' | 'line', text: string): void => {
    const element = document.querySelector<HTMLElement>(`[data-n="${name}"]`);
    if (!element) return;
    element.textContent = text;
    element.classList.add('in');
  };
  put('title', `Nightly ${info.date}`);
  put(
    'text',
    `NXAevora Engine for Windows 11 x64, built from commit ${info.commit}. The zip is ${info.mb} MB and holds no game files.`,
  );
  put('line', `Nightly ${info.date} from commit ${info.commit}, for Windows 11 x64. The zip is ${info.mb} MB.`);
};

const readCache = (): NightlyInfo | null => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isNightlyInfo(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const saveCache = (info: NightlyInfo): void => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(info));
  } catch {
    // Storage is not available: the data is not cached.
  }
};

const loadNightly = async (): Promise<void> => {
  if (!document.querySelector('[data-n="title"]') && !document.querySelector('[data-n="line"]')) return;

  const cached = readCache();
  if (cached && Date.now() - cached.time < CACHE_MS) {
    showNightly(cached);
    return;
  }

  try {
    const response = await fetch(API_URL, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return;
    const data: unknown = await response.json();
    if (!isRecord(data)) return;
    const tag = data.tag_name;
    if (typeof tag !== 'string') return;
    const match = /^nightly-(\d{4}-\d\d-\d\d)-([0-9a-f]{7,})$/.exec(tag);
    const zip = findZipAsset(data.assets);
    if (!match || !zip) return;
    const info: NightlyInfo = {
      date: match[1],
      commit: match[2],
      mb: (zip.size / 1e6).toFixed(1),
      time: Date.now(),
    };
    showNightly(info);
    saveCache(info);
  } catch {
    // The HTML text has no date, so it stays correct when the API does not answer.
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void loadNightly(), { once: true });
} else {
  void loadNightly();
}
