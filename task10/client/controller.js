import { createCategory, createTransaction, deleteTransaction, getCategories, getTransactions, updateTransaction } from './api.js';
import { loadSettings, saveSettings } from './settings.js';
import { createStore } from './state.js';
import { createView } from './ui.js';
import { validateCategoryForm, validateFilters, validateTransactionForm } from './validation.js';

export function createController() {
  const store = createStore(loadSettings());
  const view = createView();

  function persistSettings() {
    saveSettings({ theme: store.getTheme(), filters: store.getFilters() });
  }

  function renderTransactions() {
    view.renderTransactions(store.getTransactions());
    view.renderSummary(store.getSummary());
  }

  function renderCategories() {
    const categories = store.getCategories();
    const { type, categoryId } = view.readTransactionForm();

    view.renderFilterCategories(categories);
    view.setFilters(store.getFilters());
    view.renderFormCategories(categories, type, categoryId);
  }

  async function loadCategories() {
    store.setCategories(await getCategories());

    const filters = store.getFilters();
    const isKnownCategory = store.getCategories().some(({ id }) => String(id) === filters.categoryId);

    if (filters.categoryId !== '' && !isKnownCategory) {
      store.setFilters({ ...filters, categoryId: '' });
    }

    renderCategories();
  }

  async function loadTransactions() {
    store.setTransactions(await getTransactions(store.getFilters()));
    renderTransactions();
  }

  async function loadAll() {
    try {
      await loadCategories();
      await loadTransactions();
    } catch (error) {
      view.showMessage(error.message, 'error');
    }
  }

  function finishEditing() {
    store.setEditingId(null);
    view.resetTransactionForm();
    view.setEditMode(false);
  }

  function startEditing(id) {
    const transaction = store.findTransaction(id);

    if (!transaction) {
      return;
    }

    store.setEditingId(id);
    view.setFormType(transaction.type);
    view.renderFormCategories(store.getCategories(), transaction.type, transaction.category_id);
    view.fillForm(transaction);
    view.setEditMode(true);
    view.clearMessage();
  }

  async function handleTransactionSubmit() {
    view.clearMessage();

    const values = view.readTransactionForm();
    const validationError = validateTransactionForm(values);

    if (validationError !== null) {
      view.showMessage(validationError, 'error');
      return;
    }

    const payload = {
      amount: values.amount,
      category_id: values.categoryId,
      date: values.date,
      comment: values.comment,
    };

    const editingId = store.getEditingId();

    try {
      if (editingId === null) {
        await createTransaction(payload);
      } else {
        await updateTransaction(editingId, payload);
      }

      finishEditing();
      await loadTransactions();
      view.showMessage(editingId === null ? 'Операция добавлена' : 'Операция обновлена', 'success');
    } catch (error) {
      view.showMessage(error.message, 'error');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Удалить операцию?')) {
      return;
    }

    view.clearMessage();

    try {
      await deleteTransaction(id);

      if (store.getEditingId() === id) {
        finishEditing();
      }

      await loadTransactions();
      view.showMessage('Операция удалена', 'success');
    } catch (error) {
      view.showMessage(error.message, 'error');
    }
  }

  function handleListAction(action, id) {
    if (action === 'edit') {
      startEditing(id);
      return;
    }

    if (action === 'delete') {
      handleDelete(id);
    }
  }

  async function handleCategorySubmit() {
    view.clearMessage();

    const values = view.readCategoryForm();
    const validationError = validateCategoryForm(values);

    if (validationError !== null) {
      view.showMessage(validationError, 'error');
      return;
    }

    try {
      await createCategory(values);
      view.clearCategoryForm();
      await loadCategories();
      view.showMessage('Категория создана', 'success');
    } catch (error) {
      view.showMessage(error.message, 'error');
    }
  }

  async function applyFilters(filters) {
    store.setFilters(filters);
    persistSettings();

    try {
      await loadTransactions();
    } catch (error) {
      view.showMessage(error.message, 'error');
    }
  }

  function handleFilterChange() {
    view.clearMessage();

    const filters = view.readFilters();
    const validationError = validateFilters(filters);

    if (validationError !== null) {
      view.showMessage(validationError, 'error');
      return;
    }

    applyFilters(filters);
  }

  function handleFilterReset() {
    view.clearMessage();
    store.resetFilters();
    view.setFilters(store.getFilters());
    applyFilters(store.getFilters());
  }

  function handleFormTypeChange(type) {
    view.renderFormCategories(store.getCategories(), type, null);
  }

  function handleThemeToggle() {
    store.toggleTheme();
    view.applyTheme(store.getTheme());
    persistSettings();
  }

  function init() {
    view.applyTheme(store.getTheme());
    view.resetTransactionForm();
    view.setEditMode(false);

    view.onTransactionSubmit(handleTransactionSubmit);
    view.onCategorySubmit(handleCategorySubmit);
    view.onFormTypeChange(handleFormTypeChange);
    view.onCancelEdit(finishEditing);
    view.onFilterChange(handleFilterChange);
    view.onFilterReset(handleFilterReset);
    view.onThemeToggle(handleThemeToggle);
    view.onListAction(handleListAction);

    loadAll();
  }

  return { init };
}
