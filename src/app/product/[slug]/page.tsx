import { getProductBySlug, getRelatedProducts } from '@/lib/products';
import { notFound } from 'next/navigation';
import ProductDetailView from './product-detail-view';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/product-card';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Product not found',
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.category, product.id);

  return (
    <div>
      <ProductDetailView product={product} />
      
      {relatedProducts.length > 0 && (
        <div className="bg-secondary/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl mb-8 text-center">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
