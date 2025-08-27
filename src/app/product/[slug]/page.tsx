import { getProductBySlug, getRelatedProducts, products } from '@/lib/products';
import { notFound } from 'next/navigation';
import ProductDetailView from './product-detail-view';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/product-card';
import { Breadcrumb } from '@/components/breadcrumb';
import type { Product } from '@/lib/types';

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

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
  
  const breadcrumbLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: product.category.charAt(0).toUpperCase() + product.category.slice(1).replace('-', ' '), href: `/products?category=${product.category}` },
    { name: product.name },
  ];

  return (
    <div>
      <div className="container mx-auto px-4 py-6">
        <Breadcrumb links={breadcrumbLinks} />
      </div>

      <ProductDetailView product={product} />
      
      {relatedProducts.length > 0 && (
        <div className="bg-secondary/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl mb-8 text-center">Customers Also Viewed</h2>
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
