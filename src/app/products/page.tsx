import { ProductCard } from '@/components/product-card';
import type { Product } from '@/lib/types';
import { ProductsFilter } from './products-filter';

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }): Promise<Product[]> {
  const params = new URLSearchParams();
  if (searchParams.category && searchParams.category !== 'all') {
    params.append('category', searchParams.category as string);
  }
  if (searchParams.sort) {
    params.append('sort', searchParams.sort as string);
  }
  if (searchParams.price) {
    params.append('price', searchParams.price as string);
  }
   if (searchParams.search) {
    params.append('search', searchParams.search as string);
  }

  // In a real app, you would fetch from an absolute URL.
  // For this example, we'll fetch from the relative path.
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products?${params.toString()}`);
  
  // HACK: Since we don't have the absolute URL in this environment, we'll use a placeholder.
  // In a real app, you would replace this with the actual URL.
  const res = await fetch(`http://localhost:3000/api/products?${params.toString()}`, { cache: 'no-store' });


  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  return res.json();
}

async function getCategories(): Promise<string[]> {
    const res = await fetch(`http://localhost:3000/api/categories`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch categories');
    }
    return res.json();
}


export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const products = await getProducts(searchParams);
  const categories = await getCategories();
  const maxPrice = 150; // You might want to fetch this from an API as well

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
        <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Our Products</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our collection of thoughtfully designed products for a modern lifestyle.
            </p>
        </header>

        <ProductsFilter categories={['all', ...categories]} maxPrice={maxPrice} />

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-semibold mb-2">No Products Found</h2>
              <p className="text-muted-foreground">
                Try adjusting your filters or search term to find what you're looking for.
              </p>
            </div>
          )}
    </div>
  );
}
