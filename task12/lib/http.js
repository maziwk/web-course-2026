import { NextResponse } from 'next/server';

export function jsonError(message, status) {
  return NextResponse.json({ error: message }, { status });
}

export function serverError(error) {
  console.error(error);
  return jsonError('Внутренняя ошибка сервера', 500);
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
