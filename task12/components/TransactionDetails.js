import { formatMoney, typeLabel } from '@/lib/format';

export default function TransactionDetails({ transaction }) {
  const sign = transaction.type === 'income' ? '+' : '−';

  return (
    <dl className="details">
      <dt>Сумма</dt>
      <dd className={`details__amount details__amount--${transaction.type}`}>
        {sign}
        {formatMoney(transaction.amount)}
      </dd>
      <dt>Тип</dt>
      <dd>{typeLabel(transaction.type)}</dd>
      <dt>Категория</dt>
      <dd>{transaction.category_name}</dd>
      <dt>Дата</dt>
      <dd>{transaction.date}</dd>
      <dt>Комментарий</dt>
      <dd>{transaction.comment ?? '—'}</dd>
    </dl>
  );
}
