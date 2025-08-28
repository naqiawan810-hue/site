import { products as allProducts } from '@/lib/products';
import type { Product } from '@/lib/types';

export function getFilteredProducts(searchParams: { [key: string]: string | string[] | undefined }): Product[] {
  const category = searchParams?.category;
  const sort = searchParams?.sort;
  const price = searchParams?.price;
  const searchTerm = searchParams?.search;

  let filteredProducts: Product[] = [...allProducts];

  if (category && category !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  if (price) {
    filteredProducts = filteredProducts.filter(p => p.price <= Number(price));
  }
  
  if (searchTerm) {
      filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes((searchTerm as string).toLowerCase()));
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
  
  return filteredProducts;
}
