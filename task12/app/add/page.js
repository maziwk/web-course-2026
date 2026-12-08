'use client';

import { useRouter } from 'next/navigation';
import CategoryForm from '@/components/CategoryForm';
import Message from '@/components/Message';
import TransactionForm from '@/components/TransactionForm';
import useCategories from '@/hooks/useCategories';
import { createCategory, createTransaction } from '@/lib/client/api';

export default function AddPage() {
  const router = useRouter();
  const { categories, error, reload } = useCategories();

  async function handleCreateTransaction(payload) {
    await createTransaction(payload);
    router.push('/');
  }

  async function handleCreateCategory(category) {
    await createCategory(category);
    await reload();
  }

  return (
    <>
      <Message message={error ? { kind: 'error', text: error } : null} />
      <div className="forms">
        <section className="panel panel--wide">
          <h2 className="panel__title">Новая операция</h2>
          <TransactionForm categories={categories} submitLabel="Добавить" onSubmit={handleCreateTransaction} />
        </section>
        <section className="panel">
          <h2 className="panel__title">Новая категория</h2>
          <CategoryForm onCreate={handleCreateCategory} />
        </section>
      </div>
    </>
  );
}
