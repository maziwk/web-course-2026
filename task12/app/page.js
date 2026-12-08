'use client';

import { useEffect, useState } from 'react';
import FilterBar from '@/components/FilterBar';
import Message from '@/components/Message';
import SummaryCards from '@/components/SummaryCards';
import TransactionTable from '@/components/TransactionTable';
import useCategories from '@/hooks/useCategories';
import useFilters from '@/hooks/useFilters';
import useTransactions from '@/hooks/useTransactions';
import { deleteTransaction } from '@/lib/client/api';
import { validateFilters } from '@/lib/client/validation';
import { calcSummary } from '@/lib/summary';

export default function HomePage() {
  const { categories, error: categoriesError } = useCategories();
  const { filters, isReady, setFilters, resetFilters } = useFilters();
  const [actionMessage, setActionMessage] = useState(null);
  const filterError = validateFilters(filters);
  const {
    transactions,
    error: transactionsError,
    isLoading,
    reload,
  } = useTransactions(filters, isReady && filterError === null);

  useEffect(() => {
    const isKnownCategory = categories.some(({ id }) => String(id) === filters.categoryId);

    if (categories.length > 0 && filters.categoryId !== '' && !isKnownCategory) {
      setFilters({ ...filters, categoryId: '' });
    }
  }, [categories, filters, setFilters]);

  function handleFiltersChange(nextFilters) {
    setActionMessage(null);
    setFilters(nextFilters);
  }

  function handleFiltersReset() {
    setActionMessage(null);
    resetFilters();
  }

  async function handleDelete(id) {
    if (!window.confirm('Удалить операцию?')) {
      return;
    }

    try {
      await deleteTransaction(id);
      setActionMessage({ kind: 'success', text: 'Операция удалена' });
      await reload();
    } catch (deleteError) {
      setActionMessage({ kind: 'error', text: deleteError.message });
    }
  }

  const errorText = filterError ?? categoriesError ?? transactionsError;
  const message = actionMessage ?? (errorText ? { kind: 'error', text: errorText } : null);

  return (
    <>
      <Message message={message} />
      <SummaryCards summary={calcSummary(transactions)} />
      <FilterBar
        categories={categories}
        filters={filters}
        onChange={handleFiltersChange}
        onReset={handleFiltersReset}
      />
      <section className="panel">
        <h2 className="panel__title">Операции</h2>
        <TransactionTable transactions={transactions} isLoading={isLoading} onDelete={handleDelete} />
      </section>
    </>
  );
}
