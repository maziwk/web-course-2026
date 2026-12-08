import { NextResponse } from 'next/server';
import { getRepositories } from '@/lib/container';
import { jsonError, readJson, serverError } from '@/lib/http';
import { validateCategoryInput } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { categories } = getRepositories();
    return NextResponse.json(categories.findAll());
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request) {
  try {
    const { error: validationError, value } = validateCategoryInput(await readJson(request));

    if (validationError) {
      return jsonError(validationError, 400);
    }

    const { categories } = getRepositories();
    return NextResponse.json(categories.create(value), { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
