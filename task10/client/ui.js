export function createView() {
  const $ = (selector) => document.querySelector(selector);

  const messageEl = $('#message');
  const themeToggleEl = $('#theme-toggle');
  const incomeEl = $('#summary-income');
  const expenseEl = $('#summary-expense');
  const balanceEl = $('#summary-balance');
  const formTitleEl = $('#form-title');
  const transactionFormEl = $('#transaction-form');
  const amountEl = $('#amount');
  const formTypeEl = $('#form-type');
  const formCategoryEl = $('#form-category');
  const dateEl = $('#date');
  const commentEl = $('#comment');
  const submitButtonEl = $('#submit-button');
  const cancelEditEl = $('#cancel-edit');
  const categoryFormEl = $('#category-form');
  const categoryNameEl = $('#category-name');
  const categoryTypeEl = $('#category-type');
  const filterCategoryEl = $('#filter-category');
  const filterTypeEl = $('#filter-type');
  const filterFromEl = $('#filter-from');
  const filterToEl = $('#filter-to');
  const filterResetEl = $('#filter-reset');
  const bodyEl = $('#transactions-body');
  const emptyEl = $('#empty');

  const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' });

  function getToday() {
    return new Date().toLocaleDateString('sv-SE');
  }

  function typeLabel(type) {
    return type === 'income' ? 'доход' : 'расход';
  }

  function renderOptions(selectEl, options, selectedValue) {
    const optionEls = options.map(({ value, label }) => {
      const optionEl = document.createElement('option');
      optionEl.value = value;
      optionEl.textContent = label;
      return optionEl;
    });

    selectEl.replaceChildren(...optionEls);
    selectEl.value = selectedValue;

    if (selectEl.value !== selectedValue) {
      selectEl.selectedIndex = options.length > 0 ? 0 : -1;
    }
  }

  function renderFilterCategories(categories) {
    const options = [
      { value: '', label: 'Все категории' },
      ...categories.map(({ id, name, type }) => ({ value: String(id), label: `${name} (${typeLabel(type)})` })),
    ];

    renderOptions(filterCategoryEl, options, '');
  }

  function renderFormCategories(categories, type, selectedId) {
    const options = categories
      .filter((category) => category.type === type)
      .map(({ id, name }) => ({ value: String(id), label: name }));

    renderOptions(formCategoryEl, options, selectedId === null || selectedId === undefined ? '' : String(selectedId));
  }

  function createCell(text, className) {
    const cell = document.createElement('td');
    cell.textContent = text;

    if (className) {
      cell.className = className;
    }

    return cell;
  }

  function createActionButton(label, action, id) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `button button--small button--${action}`;
    button.textContent = label;
    button.dataset.action = action;
    button.dataset.id = String(id);
    return button;
  }

  function createRow(transaction) {
    const row = document.createElement('tr');
    row.className = `row row--${transaction.type}`;

    const sign = transaction.type === 'income' ? '+' : '−';
    const actionsCell = document.createElement('td');
    actionsCell.className = 'table__actions';
    actionsCell.append(
      createActionButton('Изменить', 'edit', transaction.id),
      createActionButton('Удалить', 'delete', transaction.id),
    );

    row.append(
      createCell(transaction.date),
      createCell(transaction.category_name),
      createCell(transaction.comment ?? ''),
      createCell(`${sign}${money.format(transaction.amount)}`, 'table__amount'),
      actionsCell,
    );

    return row;
  }

  function renderTransactions(transactions) {
    bodyEl.replaceChildren(...transactions.map(createRow));
    emptyEl.hidden = transactions.length > 0;
  }

  function renderSummary({ income, expense, balance }) {
    incomeEl.textContent = money.format(income);
    expenseEl.textContent = money.format(expense);
    balanceEl.textContent = money.format(balance);
    balanceEl.classList.toggle('summary__value--negative', balance < 0);
  }

  function readTransactionForm() {
    return {
      amount: amountEl.value === '' ? Number.NaN : Number(amountEl.value),
      type: formTypeEl.value,
      categoryId: formCategoryEl.value === '' ? null : Number(formCategoryEl.value),
      date: dateEl.value,
      comment: commentEl.value.trim(),
    };
  }

  function setFormType(type) {
    formTypeEl.value = type;
  }

  function fillForm({ amount, date, comment }) {
    amountEl.value = amount;
    dateEl.value = date;
    commentEl.value = comment ?? '';
  }

  function resetTransactionForm() {
    amountEl.value = '';
    commentEl.value = '';
    dateEl.value = getToday();
  }

  function setEditMode(isEditing) {
    formTitleEl.textContent = isEditing ? 'Редактирование операции' : 'Новая операция';
    submitButtonEl.textContent = isEditing ? 'Сохранить' : 'Добавить';
    cancelEditEl.hidden = !isEditing;
  }

  function readCategoryForm() {
    return { name: categoryNameEl.value.trim(), type: categoryTypeEl.value };
  }

  function clearCategoryForm() {
    categoryNameEl.value = '';
  }

  function readFilters() {
    return {
      categoryId: filterCategoryEl.value,
      type: filterTypeEl.value,
      from: filterFromEl.value,
      to: filterToEl.value,
    };
  }

  function setFilters({ categoryId, type, from, to }) {
    filterCategoryEl.value = categoryId;
    filterTypeEl.value = type;
    filterFromEl.value = from;
    filterToEl.value = to;
  }

  function showMessage(text, kind) {
    messageEl.textContent = text;
    messageEl.className = `message message--${kind}`;
    messageEl.hidden = false;
  }

  function clearMessage() {
    messageEl.hidden = true;
    messageEl.textContent = '';
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeToggleEl.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
  }

  function onTransactionSubmit(handler) {
    transactionFormEl.addEventListener('submit', (event) => {
      event.preventDefault();
      handler();
    });
  }

  function onCategorySubmit(handler) {
    categoryFormEl.addEventListener('submit', (event) => {
      event.preventDefault();
      handler();
    });
  }

  function onFormTypeChange(handler) {
    formTypeEl.addEventListener('change', () => handler(formTypeEl.value));
  }

  function onCancelEdit(handler) {
    cancelEditEl.addEventListener('click', handler);
  }

  function onFilterChange(handler) {
    [filterCategoryEl, filterTypeEl, filterFromEl, filterToEl].forEach((element) => {
      element.addEventListener('change', handler);
    });
  }

  function onFilterReset(handler) {
    filterResetEl.addEventListener('click', handler);
  }

  function onThemeToggle(handler) {
    themeToggleEl.addEventListener('click', handler);
  }

  function onListAction(handler) {
    bodyEl.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-action]');

      if (button) {
        handler(button.dataset.action, Number(button.dataset.id));
      }
    });
  }

  return {
    renderFilterCategories,
    renderFormCategories,
    renderTransactions,
    renderSummary,
    readTransactionForm,
    setFormType,
    fillForm,
    resetTransactionForm,
    setEditMode,
    readCategoryForm,
    clearCategoryForm,
    readFilters,
    setFilters,
    showMessage,
    clearMessage,
    applyTheme,
    onTransactionSubmit,
    onCategorySubmit,
    onFormTypeChange,
    onCancelEdit,
    onFilterChange,
    onFilterReset,
    onThemeToggle,
    onListAction,
  };
}
