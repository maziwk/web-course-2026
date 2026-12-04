import { SCROLL_MARGIN } from './config.js';

export function createView() {
  const postsEl = document.querySelector('#posts');
  const searchEl = document.querySelector('#search');
  const loadingEl = document.querySelector('#loading');
  const emptyEl = document.querySelector('#empty');
  const endEl = document.querySelector('#end');
  const errorEl = document.querySelector('#error');
  const errorTextEl = document.querySelector('#error-text');
  const retryEl = document.querySelector('#retry');
  const sentinelEl = document.querySelector('#sentinel');

  function createCard(post) {
    const card = document.createElement('article');
    card.className = 'card';

    const title = document.createElement('h2');
    title.className = 'card__title';
    title.textContent = post.title;

    const body = document.createElement('p');
    body.className = 'card__body';
    body.textContent = post.body;

    const author = document.createElement('span');
    author.className = 'card__author';
    author.textContent = `Автор: ${post.userId}`;

    card.append(title, body, author);
    return card;
  }

  function renderPosts(posts) {
    postsEl.replaceChildren(...posts.map(createCard));
  }

  function showLoading(isVisible) {
    loadingEl.hidden = !isVisible;
  }

  function showEmpty(isVisible) {
    emptyEl.hidden = !isVisible;
  }

  function showEnd(isVisible) {
    endEl.hidden = !isVisible;
  }

  function showError(message) {
    errorEl.hidden = message === null;
    errorTextEl.textContent = message ?? '';
  }

  function onSearchInput(handler) {
    searchEl.addEventListener('input', () => handler(searchEl.value));
  }

  function onRetryClick(handler) {
    retryEl.addEventListener('click', handler);
  }

  function observeBottom(onReach) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onReach();
        }
      },
      { rootMargin: SCROLL_MARGIN },
    );

    observer.observe(sentinelEl);

    function rearm() {
      observer.unobserve(sentinelEl);
      observer.observe(sentinelEl);
    }

    return { rearm };
  }

  return {
    renderPosts,
    showLoading,
    showEmpty,
    showEnd,
    showError,
    onSearchInput,
    onRetryClick,
    observeBottom,
  };
}
