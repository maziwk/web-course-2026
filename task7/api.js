import { API_URL } from './config.js';

export async function fetchPosts(start, limit) {
  try {
    const response = await fetch(`${API_URL}?_start=${start}&_limit=${limit}`);

    if (!response.ok) {
      return { ok: false, message: `Сервер вернул ошибку ${response.status}. Попробуйте ещё раз.` };
    }

    const posts = await response.json();
    return { ok: true, posts };
  } catch {
    return { ok: false, message: 'Не удалось загрузить посты. Проверьте подключение к интернету.' };
  }
}
