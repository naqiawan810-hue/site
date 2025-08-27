import { getRelatedProducts, products } from '@/lib/products';
import { notFound } from 'next/navigation';
import ProductDetailView from './product-detail-view';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/product-card';
import { Breadcrumb } from '@/components/breadcrumb';
import type { Product } from '@/lib/types';

async function getProduct(slug: string): Promise<Product> {
  const res = await fetch(`http://localhost:3000/api/products/${slug}`, { cache: 'no-store' });
  if (!res.ok) {
    notFound();
  }
  return res.json();
}

async function getStaticProducts(): Promise<Product[]> {
    const res = await fetch(`http://localhost:3000/api/products`, { cache: 'no-store' });
    if (!res.ok) {
        return [];
    }
    return res.json();
}

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const products = await getStaticProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.slug);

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

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  // The related products logic can remain the same for now
  const relatedProducts = getRelatedProducts(product.category, product.id);
  
  const breadcrumbLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: product.category.charAt(0).toUpperCase() + product.category.slice(1).replace('-', ' '), href: `/products?category=${product.category}` },
    { name: product.name },
  ];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb links={breadcrumbLinks} />
      </div>

      <ProductDetailView product={product} />
      
      {relatedProducts.length > 0 && (
        <section className="bg-secondary py-20 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center tracking-tight">Customers Also Viewed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
