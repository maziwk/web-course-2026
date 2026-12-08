import { NextResponse } from 'next/server';
import { getRepositories } from '@/lib/container';
import { jsonError, readJson, serverError } from '@/lib/http';
import { validateTransactionFilters, validateTransactionInput } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const query = Object.fromEntries(request.nextUrl.searchParams);
    const { error: validationError, value } = validateTransactionFilters(query);

    if (validationError) {
      return jsonError(validationError, 400);
    }

    const { transactions } = getRepositories();
    return NextResponse.json(transactions.findAll(value));
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request) {
  try {
    const { categories, transactions } = getRepositories();
    const { error: validationError, value } = validateTransactionInput(await readJson(request), categories);

    if (validationError) {
      return jsonError(validationError, 400);
    }

    return NextResponse.json(transactions.create(value), { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
