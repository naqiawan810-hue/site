import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

interface Category {
    name: string;
    image: string;
    aiHint: string;
}

async function getCategories(): Promise<Category[]> {
    const res = await fetch(`http://localhost:3000/api/categories`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch categories');
    }
    const categoriesData = await res.json();
    // In a real app, the API would return the image and AI hint.
    // For now, we'll just use a placeholder.
    return categoriesData.map((cat: string) => ({
        name: cat,
        image: `https://picsum.photos/seed/cat-${cat}/600/600`,
        aiHint: `modern ${cat.replace('-', ' ')}`
    }));
}


export default async function CategoryPage() {
  const categories = await getCategories();

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Product Categories</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse our products by category to find exactly what you're looking for.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <Link key={cat.name} href={`/products?category=${cat.name}`} className="group block">
            <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
              <div className="overflow-hidden relative h-80">
                <Image
                  src={cat.image}
                  alt={`Category: ${cat.name}`}
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  data-ai-hint={cat.aiHint}
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <CardHeader className="absolute bottom-0 left-0 right-0 p-6 bg-transparent">
                <CardTitle className="text-2xl capitalize text-white transition-colors">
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
