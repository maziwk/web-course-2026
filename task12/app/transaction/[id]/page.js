'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import Message from '@/components/Message';
import TransactionDetails from '@/components/TransactionDetails';
import TransactionForm from '@/components/TransactionForm';
import useCategories from '@/hooks/useCategories';
import { deleteTransaction, fetchTransaction, updateTransaction } from '@/lib/client/api';

export default function TransactionPage() {
  const { id } = useParams();
  const router = useRouter();
  const { categories } = useCategories();
  const [transaction, setTransaction] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const load = useCallback(async () => {
    try {
      setTransaction(await fetchTransaction(id));
      setError(null);
    } catch (loadError) {
      setTransaction(null);
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleUpdate(payload) {
    await updateTransaction(id, payload);
    setIsEditing(false);
    await load();
  }

  async function handleDelete() {
    if (!window.confirm('Удалить операцию?')) {
      return;
    }

    try {
      await deleteTransaction(id);
      router.push('/');
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  return (
    <>
      <Message message={error ? { kind: 'error', text: error } : null} />
      <section className="panel">
        <h2 className="panel__title">Операция №{id}</h2>
        {isLoading && <p className="empty">Загрузка…</p>}
        {transaction && !isEditing && (
          <>
            <TransactionDetails transaction={transaction} />
            <div className="form__actions">
              <button className="button" type="button" onClick={() => setIsEditing(true)}>
                Редактировать
              </button>
              <button className="button button--delete" type="button" onClick={handleDelete}>
                Удалить
              </button>
            </div>
          </>
        )}
        {transaction && isEditing && (
          <TransactionForm
            categories={categories}
            initialValues={transaction}
            submitLabel="Сохранить"
            onSubmit={handleUpdate}
            onCancel={() => setIsEditing(false)}
          />
        )}
        <p className="back">
          <Link href="/">← К списку операций</Link>
        </p>
      </section>
    </>
  );
}
