type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'gemini-periodic-theme';

export const THEME_INIT_SCRIPT = `try{const d=localStorage.getItem('${THEME_STORAGE_KEY}')==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch{}`;

const themeListeners = new Set<() => void>();

export function subscribeTheme(listener: () => void): () => void {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

export function getClientTheme(): ThemeMode {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function getServerTheme(): ThemeMode {
  return 'light';
}

export function applyTheme(next: ThemeMode): void {
  const isDark = next === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = next;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
  }
  for (const listener of themeListeners) {
    listener();
  }
}
