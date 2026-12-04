import { N_PER_FETCH, TOTAL_POSTS } from './config.js';

export function createModel() {
  const state = {
    posts: [],
    query: '',
    isLoading: false,
    isFinished: false,
    error: null,
  };

  function getLoadedCount() {
    return state.posts.length;
  }

  function addPosts(newPosts) {
    state.posts = [...state.posts, ...newPosts];
    state.isFinished = newPosts.length < N_PER_FETCH || state.posts.length >= TOTAL_POSTS;
  }

  function setQuery(query) {
    state.query = query;
  }

  function getVisiblePosts() {
    const normalizedQuery = state.query.trim().toLowerCase();
    return state.posts.filter((post) => post.title.toLowerCase().includes(normalizedQuery));
  }

  function setLoading(value) {
    state.isLoading = value;
  }

  function isLoading() {
    return state.isLoading;
  }

  function isFinished() {
    return state.isFinished;
  }

  function setError(message) {
    state.error = message;
  }

  function getError() {
    return state.error;
  }

  return {
    getLoadedCount,
    addPosts,
    setQuery,
    getVisiblePosts,
    setLoading,
    isLoading,
    isFinished,
    setError,
    getError,
  };
}
