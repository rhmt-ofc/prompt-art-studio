// localStorage helpers with safe JSON parse

export interface RamadhanProfile {
  nama: string;
  bio?: string;
  goals?: {
    targetHalaman: number;
    targetTarawih: number;
  };
  createdAt: string;
}

export interface DailyRecord {
  tanggal: string; // YYYY-MM-DD
  puasa: {
    status: 'ramadhan' | 'sunnah' | 'tidak_uzur' | 'tidak_lainnya' | null;
    alasan?: string;
  };
  sholat: {
    subuh: boolean;
    dzuhur: boolean;
    ashar: boolean;
    maghrib: boolean;
    isya: boolean;
  };
  quran: {
    halaman: number;
  };
  catatan?: string;
}

const PROFILE_KEY = 'ramadhan_profile';
const RECORDS_KEY = 'ramadhan_records';

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('localStorage write failed', e);
  }
}

// Profile
export const getProfile = (): RamadhanProfile | null => safeGet<RamadhanProfile | null>(PROFILE_KEY, null);
export const setProfile = (p: RamadhanProfile) => safeSet(PROFILE_KEY, p);
export const clearProfile = () => localStorage.removeItem(PROFILE_KEY);

// Daily records
export const getRecords = (): DailyRecord[] => safeGet<DailyRecord[]>(RECORDS_KEY, []);
export const setRecords = (r: DailyRecord[]) => safeSet(RECORDS_KEY, r);

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getTodayRecord(): DailyRecord {
  const key = getTodayKey();
  const records = getRecords();
  const existing = records.find(r => r.tanggal === key);
  if (existing) return existing;
  return {
    tanggal: key,
    puasa: { status: null },
    sholat: { subuh: false, dzuhur: false, ashar: false, maghrib: false, isya: false },
    quran: { halaman: 0 },
  };
}

export function saveTodayRecord(record: DailyRecord): void {
  const records = getRecords();
  const idx = records.findIndex(r => r.tanggal === record.tanggal);
  if (idx >= 0) records[idx] = record;
  else records.push(record);
  setRecords(records);
}

export function clearAllData(): void {
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(RECORDS_KEY);
  localStorage.removeItem('ramadhan_prayer_times');
}
