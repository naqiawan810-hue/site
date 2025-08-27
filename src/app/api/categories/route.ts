import { NextResponse } from 'next/server';
import { products } from '@/lib/products';

export async function GET() {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  return NextResponse.json(categories);
}
