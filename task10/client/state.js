import { EMPTY_FILTERS } from './config.js';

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

export function createStore(settings) {
  const state = {
    categories: [],
    transactions: [],
    filters: { ...settings.filters },
    theme: settings.theme,
    editingId: null,
  };

  function getCategories() {
    return state.categories;
  }

  function setCategories(categories) {
    state.categories = categories;
  }

  function getTransactions() {
    return state.transactions;
  }

  function setTransactions(transactions) {
    state.transactions = transactions;
  }

  function findTransaction(id) {
    return state.transactions.find((transaction) => transaction.id === id);
  }

  function getFilters() {
    return state.filters;
  }

  function setFilters(filters) {
    state.filters = { ...filters };
  }

  function resetFilters() {
    state.filters = { ...EMPTY_FILTERS };
  }

  function getTheme() {
    return state.theme;
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
  }

  function getEditingId() {
    return state.editingId;
  }

  function setEditingId(id) {
    state.editingId = id;
  }

  function getSummary() {
    return calcSummary(state.transactions);
  }

  return {
    getCategories,
    setCategories,
    getTransactions,
    setTransactions,
    findTransaction,
    getFilters,
    setFilters,
    resetFilters,
    getTheme,
    toggleTheme,
    getEditingId,
    setEditingId,
    getSummary,
  };
}
