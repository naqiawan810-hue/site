import { getRelatedProducts, products, getProductBySlug } from '@/lib/products';
import { notFound } from 'next/navigation';
import ProductDetailView from './product-detail-view';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/product-card';
import { Breadcrumb } from '@/components/breadcrumb';
import type { Product } from '@/lib/types';
import { JsonLd } from '@/components/json-ld';

async function getProduct(slug: string): Promise<Product | undefined> {
  // Directly use the function instead of fetching
  return getProductBySlug(slug);
}

type Props = {
  params: { slug:string };
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.slug);

  if (!product) {
    return {
      title: 'Product not found',
      description: 'The product you are looking for does not exist.',
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.images[0].src,
          width: 600,
          height: 600,
          alt: product.name,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
      images: [product.images[0].src],
    },
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);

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

  const productLdJson = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images.map(img => img.src),
    description: product.description,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'ZeroCommerce Lite'
    },
    offers: {
      '@type': 'Offer',
      url: `https://your-website.com/product/${product.slug}`,
      priceCurrency: 'PKR',
      price: product.salePrice ?? product.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: Math.floor(Math.random() * 100) + 1 // Placeholder review count
    }
  };

  return (
    <>
      <JsonLd data={productLdJson} />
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
    </>
  );
}
