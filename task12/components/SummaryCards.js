import { formatMoney } from '@/lib/format';

export default function SummaryCards({ summary }) {
  const { income, expense, balance } = summary;

  return (
    <section className="summary" aria-label="Сводка">
      <article className="summary__item summary__item--income">
        <span className="summary__label">Доходы</span>
        <strong className="summary__value">{formatMoney(income)}</strong>
      </article>
      <article className="summary__item summary__item--expense">
        <span className="summary__label">Расходы</span>
        <strong className="summary__value">{formatMoney(expense)}</strong>
      </article>
      <article className="summary__item">
        <span className="summary__label">Баланс</span>
        <strong className={balance < 0 ? 'summary__value summary__value--negative' : 'summary__value'}>
          {formatMoney(balance)}
        </strong>
      </article>
    </section>
  );
}
