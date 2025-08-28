'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/hero-section';
import { Testimonials } from '@/components/testimonials';
import { ProductCard } from '@/components/product-card';
import { getProducts } from '@/lib/products';
import type { Product } from '@/lib/types';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';
import { BrandLogos } from '@/components/brand-logos';

export default function Home() {
  const [products] = useState<Product[]>(getProducts());

  const featuredCategories = [
    { name: 'kitchen', image: 'https://picsum.photos/seed/cat-kitchen/400/400', aiHint: 'modern kitchen' },
    { name: 'office', image: 'https://picsum.photos/seed/cat-office/400/400', aiHint: 'home office' },
    { name: 'home-decor', image: 'https://picsum.photos/seed/cat-decor/400/400', aiHint: 'stylish home decor' },
    { name: 'living-room', image: 'https://picsum.photos/seed/cat-living/400/400', aiHint: 'cozy living room' },
  ];

  return (
    <div className="bg-background">
      <HeroSection />

      <section id="featured-categories" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Shop by Category</h2>
            <p className="mt-4 text-lg text-muted-foreground">Find what you need in our curated collections.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {featuredCategories.map((cat) => (
              <Link key={cat.name} href={`/products?category=${cat.name}`} className="group block text-center">
                <div className="overflow-hidden rounded-lg mb-4 aspect-square">
                  <Image
                    src={cat.image}
                    alt={`Category: ${cat.name}`}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                    data-ai-hint={cat.aiHint}
                  />
                </div>
                <h3 className="font-headline text-xl capitalize transition-colors group-hover:text-primary">{cat.name.replace('-', ' ')}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="promotional-banner" className="bg-secondary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Less, but better.</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">Embrace the new season with our latest collection. Get up to 30% off on selected items.</p>
          <Button asChild size="lg">
            <Link href="/products?category=home-decor">Shop The Collection</Link>
          </Button>
        </div>
      </section>
      
      <BrandLogos />

      <section id="featured-products" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <header className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Products</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover a curated selection of products designed for a mindful and modern lifestyle.
            </p>
          </header>
      
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/products">
                View All Products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section id="brand-story" className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="overflow-hidden rounded-lg">
            <Image
              src="https://picsum.photos/seed/brandstory/800/600"
              alt="Brand Story"
              width={800}
              height={600}
              className="w-full h-full object-cover"
              data-ai-hint="minimalist interior"
            />
          </div>
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Elegance in Simplicity</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At ZeroCommerce Lite, we believe in the elegance of simplicity. Our mission is to provide high-quality, sustainable products that bring joy and functionality into your life without the clutter. We are passionate about mindful consumption and timeless design, offering a curated collection that reflects our commitment to a better, more intentional way of living.
            </p>
            <Button asChild variant="link" className="p-0 h-auto">
              <Link href="/about">Learn More About Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="newsletter-signup" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Community</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Sign up for our newsletter to receive exclusive offers, new product announcements, and inspiration for a minimalist lifestyle.
          </p>
          <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <Input type="email" placeholder="Enter your email" className="h-12 text-base flex-1" />
            <Button type="submit" size="lg">Subscribe</Button>
          </form>
          <p className="text-xs text-muted-foreground mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>
    </div>
  );
}
