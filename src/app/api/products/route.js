import { NextResponse } from 'next/server';
import { products } from '@/data/products';

// GET /api/products
export function GET() {
  return NextResponse.json({ products });
}
