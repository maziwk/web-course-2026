function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

export function calcSummary(transactions) {
  const sumByType = (type) =>
    roundMoney(
      transactions.filter((transaction) => transaction.type === type).reduce((total, { amount }) => total + amount, 0),
    );

  const income = sumByType('income');
  const expense = sumByType('expense');

  return { income, expense, balance: roundMoney(income - expense) };
}
