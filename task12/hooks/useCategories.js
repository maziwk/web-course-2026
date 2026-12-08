import { useCallback, useEffect, useState } from 'react';
import { fetchCategories } from '@/lib/client/api';

export default function useCategories() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    try {
      setCategories(await fetchCategories());
      setError(null);
    } catch (loadError) {
      setError(loadError.message);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { categories, error, reload };
}
