import { EMPTY_FILTERS, STORAGE_KEY } from './config.js';

function getDefaultSettings() {
  return { theme: 'light', filters: { ...EMPTY_FILTERS } };
}

export function loadSettings() {
  const defaults = getDefaultSettings();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw === null) {
      return defaults;
    }

    const parsed = JSON.parse(raw);

    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      filters: { ...defaults.filters, ...parsed.filters },
    };
  } catch {
    return defaults;
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    return;
  }
}
