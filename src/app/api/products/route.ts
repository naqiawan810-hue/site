import { NextResponse } from 'next/server';
import { products as allProducts } from '@/lib/products';
import type { Product } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const sort = searchParams.get('sort');
  const price = searchParams.get('price');
  const searchTerm = searchParams.get('search');

  let filteredProducts: Product[] = [...allProducts];

  if (category && category !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  if (price) {
    filteredProducts = filteredProducts.filter(p => p.price <= Number(price));
  }
  
  if (searchTerm) {
      filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }

  if (sort) {
    switch (sort) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'name-asc':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
  }

  return NextResponse.json(filteredProducts);
}
