import { useCallback, useEffect, useState } from 'react';
import { fetchTransactions } from '@/lib/client/api';

export default function useTransactions(filters, isEnabled) {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { categoryId, type, from, to } = filters;

  const reload = useCallback(async () => {
    setIsLoading(true);

    try {
      setTransactions(await fetchTransactions({ categoryId, type, from, to }));
      setError(null);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }, [categoryId, type, from, to]);

  useEffect(() => {
    if (isEnabled) {
      reload();
    }
  }, [isEnabled, reload]);

  return { transactions, error, isLoading, reload };
}
