const STORAGE_PREFIX = 'museum-curator-data';

const StorageKeys = {
  EXHIBITS: 'exhibits',
  EXHIBITIONS: 'exhibitions',
  CHALLENGES: 'challenges',
  INITIALIZED: 'initialized',
} as const;

function getPrefixedKey(key: string): string {
  return `${STORAGE_PREFIX}-${key}`;
}

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(getPrefixedKey(key));
    if (stored) {
      return JSON.parse(stored) as T;
    }
  } catch (e) {
    console.error('Failed to load from storage:', e);
  }
  return defaultValue;
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(getPrefixedKey(key), JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to storage:', e);
  }
}

function removeFromStorage(key: string): void {
  localStorage.removeItem(getPrefixedKey(key));
}

export function loadExhibits<T>(defaultValue: T): T {
  return loadFromStorage(StorageKeys.EXHIBITS, defaultValue);
}

export function saveExhibits<T>(value: T): void {
  saveToStorage(StorageKeys.EXHIBITS, value);
}

export function loadExhibitions<T>(defaultValue: T): T {
  return loadFromStorage(StorageKeys.EXHIBITIONS, defaultValue);
}

export function saveExhibitions<T>(value: T): void {
  saveToStorage(StorageKeys.EXHIBITIONS, value);
}

export function loadChallengeRecords<T>(defaultValue: T): T {
  return loadFromStorage(StorageKeys.CHALLENGES, defaultValue);
}

export function saveChallengeRecords<T>(value: T): void {
  saveToStorage(StorageKeys.CHALLENGES, value);
}

export function loadInitialized(defaultValue: boolean): boolean {
  return loadFromStorage(StorageKeys.INITIALIZED, defaultValue);
}

export function saveInitialized(value: boolean): void {
  saveToStorage(StorageKeys.INITIALIZED, value);
}

const THEME_KEY = 'theme';

export function loadTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (e) {
    console.error('Failed to load theme from storage:', e);
    return null;
  }
}

export function saveTheme(theme: string): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    console.error('Failed to save theme to storage:', e);
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export function formatDate(date: Date | string | number): string {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getToday(): string {
  return formatDate(new Date());
}

export function compressImage(file: File, maxWidth: number = 400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function randomPick<T>(array: T[], count: number): T[] {
  return shuffleArray(array).slice(0, Math.min(count, array.length));
}
