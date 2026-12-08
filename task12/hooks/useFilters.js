import { useCallback, useEffect, useState } from 'react';
import { EMPTY_FILTERS, loadSettings, saveSettings } from '@/lib/client/settings';

export default function useFilters() {
  const [filters, setFiltersState] = useState(EMPTY_FILTERS);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setFiltersState(loadSettings().filters);
    setIsReady(true);
  }, []);

  const setFilters = useCallback((nextFilters) => {
    setFiltersState(nextFilters);
    saveSettings({ ...loadSettings(), filters: nextFilters });
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS);
  }, [setFilters]);

  return { filters, isReady, setFilters, resetFilters };
}
