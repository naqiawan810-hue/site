import { NextResponse } from 'next/server';
import { getFilteredProducts } from '@/app/products/product-filter-logic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  // Convert URLSearchParams to a plain object
  const searchParamsObject: { [key: string]: string } = {};
  for (const [key, value] of searchParams.entries()) {
      searchParamsObject[key] = value;
  }

  const filteredProducts = getFilteredProducts(searchParamsObject);

  return NextResponse.json(filteredProducts);
}
