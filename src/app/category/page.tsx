'use client';

import Link from 'next/link';
import Image from 'next/image';
import { products as allProducts } from '@/lib/products';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

const categoriesMap = new Map<string, {name: string; image: string; aiHint: string }>();
allProducts.forEach(p => {
    if (!categoriesMap.has(p.category)) {
        categoriesMap.set(p.category, {
            name: p.category,
            image: p.images[0].src,
            aiHint: p.images[0].aiHint
        });
    }
});

const categories = Array.from(categoriesMap.values());

export default function CategoryPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-6xl mb-2">Categories</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse our products by category to find exactly what you're looking for.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <Link key={cat.name} href={`/products?category=${cat.name}`} className="group block">
            <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl">
              <div className="overflow-hidden relative h-64">
                <Image
                  src={cat.image}
                  alt={`Category: ${cat.name}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={cat.aiHint}
                />
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl capitalize transition-colors group-hover:text-primary">
                    {cat.name.replace('-', ' ')}
                </CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
