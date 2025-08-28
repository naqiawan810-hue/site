import { ProductCard } from '@/components/product-card';
import type { Product } from '@/lib/types';
import { ProductsFilter } from './products-filter';
import { products as allProducts } from '@/lib/products';
import { getFilteredProducts } from './product-filter-logic';

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }): Promise<Product[]> {
    return getFilteredProducts(searchParams);
}

async function getCategories(): Promise<string[]> {
    const categories = Array.from(new Set(allProducts.map((p) => p.category)));
    return categories;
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
