import { NextResponse } from 'next/server';
import { findProduct } from '@/data/products';

// GET /api/products/:id
export function GET(_req, { params }) {
  const { id } = params;
  const product = findProduct(id);
  if (!product) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json({ product });
}
