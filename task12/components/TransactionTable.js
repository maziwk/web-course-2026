import Link from 'next/link';
import { formatMoney } from '@/lib/format';

export default function TransactionTable({ transactions, isLoading, onDelete }) {
  if (transactions.length === 0) {
    return <p className="empty">{isLoading ? 'Загрузка…' : 'Операций нет'}</p>;
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Дата</th>
            <th>Категория</th>
            <th>Комментарий</th>
            <th className="table__amount">Сумма</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => {
            const sign = transaction.type === 'income' ? '+' : '−';

            return (
              <tr key={transaction.id} className={`row row--${transaction.type}`}>
                <td>{transaction.date}</td>
                <td>{transaction.category_name}</td>
                <td>{transaction.comment ?? ''}</td>
                <td className="table__amount">
                  {sign}
                  {formatMoney(transaction.amount)}
                </td>
                <td className="table__actions">
                  <Link className="button button--small button--edit" href={`/transaction/${transaction.id}`}>
                    Подробнее
                  </Link>
                  <button
                    className="button button--small button--delete"
                    type="button"
                    onClick={() => onDelete(transaction.id)}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
