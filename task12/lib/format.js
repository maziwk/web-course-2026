const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' });

export function formatMoney(value) {
  return money.format(value);
}

export function typeLabel(type) {
  return type === 'income' ? 'доход' : 'расход';
}
