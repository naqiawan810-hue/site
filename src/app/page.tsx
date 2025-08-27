'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/product-card';
import { getProducts, products as allProducts } from '@/lib/products';
import type { Product } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

const categories = ['all', ...Array.from(new Set(allProducts.map((p) => p.category)))];
const maxPrice = Math.max(...allProducts.map((p) => p.price));

export default function Home() {
  const searchParams = useSearchParams();
  const [products] = useState<Product[]>(getProducts());
  
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState([0, searchParams.get('price') ? Number(searchParams.get('price')) : maxPrice]);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [displayPrice, setDisplayPrice] = useState(priceRange[1]);

  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || 'all');
    setPriceRange([0, searchParams.get('price') ? Number(searchParams.get('price')) : maxPrice]);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesPrice = product.price <= priceRange[1];
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [products, category, priceRange, searchTerm]);
  
  const handlePriceChange = (value: number[]) => {
    setPriceRange([0, value[0]]);
    setDisplayPrice(value[0]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-6xl mb-2">Our Collection</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover a curated selection of products designed for a mindful and modern lifestyle.
        </p>
      </header>

      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <Label htmlFor="category-select" className="text-sm font-medium">Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="category-select" className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat} className="capitalize">{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-1 md:col-span-2">
          <Label htmlFor="price-slider" className="text-sm font-medium">
            Max Price: ${displayPrice.toFixed(2)}
          </Label>
          <Slider
            id="price-slider"
            max={maxPrice}
            step={1}
            defaultValue={[displayPrice]}
            onValueChange={handlePriceChange}
          />
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="font-headline text-2xl mb-2">No Products Found</h2>
          <p className="text-muted-foreground">
            Try adjusting your filters or search term.
          </p>
        </div>
      )}
    </div>
  );
}
