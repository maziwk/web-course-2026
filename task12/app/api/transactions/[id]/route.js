import { NextResponse } from 'next/server';
import { getRepositories } from '@/lib/container';
import { jsonError, readJson, serverError } from '@/lib/http';
import { parseId, validateTransactionInput } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const id = parseId((await params).id);

    if (id === null) {
      return jsonError('Некорректный id операции', 400);
    }

    const { transactions } = getRepositories();
    const transaction = transactions.findById(id);

    if (!transaction) {
      return jsonError('Операция не найдена', 404);
    }

    return NextResponse.json(transaction);
  } catch (error) {
    return serverError(error);
  }
}

export async function PUT(request, { params }) {
  try {
    const id = parseId((await params).id);

    if (id === null) {
      return jsonError('Некорректный id операции', 400);
    }

    const { categories, transactions } = getRepositories();
    const { error: validationError, value } = validateTransactionInput(await readJson(request), categories);

    if (validationError) {
      return jsonError(validationError, 400);
    }

    const updated = transactions.updateById(id, value);

    if (!updated) {
      return jsonError('Операция не найдена', 404);
    }

    return NextResponse.json(updated);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request, { params }) {
  try {
    const id = parseId((await params).id);

    if (id === null) {
      return jsonError('Некорректный id операции', 400);
    }

    const { transactions } = getRepositories();

    if (!transactions.deleteById(id)) {
      return jsonError('Операция не найдена', 404);
    }

    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    return serverError(error);
  }
}
