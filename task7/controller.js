import { fetchPosts } from './api.js';
import { DEBOUNCE_DELAY, N_PER_FETCH } from './config.js';
import { debounce } from './utils.js';

export function createController(model, view) {
  function refresh() {
    const visiblePosts = model.getVisiblePosts();
    view.renderPosts(visiblePosts);
    view.showEmpty(visiblePosts.length === 0 && model.getLoadedCount() > 0);
    view.showEnd(model.isFinished());
  }

  async function loadNext() {
    if (model.isLoading() || model.isFinished() || model.getError() !== null) {
      return false;
    }

    model.setLoading(true);
    view.showLoading(true);

    const result = await fetchPosts(model.getLoadedCount(), N_PER_FETCH);

    model.setLoading(false);
    view.showLoading(false);

    if (!result.ok) {
      model.setError(result.message);
      view.showError(result.message);
      return false;
    }

    model.addPosts(result.posts);
    refresh();
    return true;
  }

  function init() {
    const bottom = view.observeBottom(handleReach);

    async function handleReach() {
      const isLoaded = await loadNext();
      if (isLoaded) {
        bottom.rearm();
      }
    }

    function handleRetry() {
      model.setError(null);
      view.showError(null);
      handleReach();
    }

    const applyQuery = debounce((query) => {
      model.setQuery(query);
      refresh();
      bottom.rearm();
    }, DEBOUNCE_DELAY);

    view.onSearchInput(applyQuery);
    view.onRetryClick(handleRetry);
  }

  return { init };
}
