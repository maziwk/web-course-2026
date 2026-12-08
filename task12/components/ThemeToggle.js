'use client';

import { useEffect, useState } from 'react';
import { loadSettings, saveSettings } from '@/lib/client/settings';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = loadSettings().theme;
    setTheme(savedTheme);
    document.documentElement.dataset.theme = savedTheme;
  }, []);

  function handleClick() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    saveSettings({ ...loadSettings(), theme: nextTheme });
  }

  return (
    <button className="button button--ghost" type="button" onClick={handleClick}>
      {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
    </button>
  );
}
