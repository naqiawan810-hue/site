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
const maxPrice = Math.ceil(Math.max(...allProducts.map((p) => p.price)));

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [products] = useState<Product[]>(getProducts());
  
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState([0, searchParams.get('price') ? Number(searchParams.get('price')) : maxPrice]);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [displayPrice, setDisplayPrice] = useState(priceRange[1]);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');

  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || 'all');
    setSortBy(searchParams.get('sort') || 'relevance');
    const priceFromSearch = searchParams.get('price');
    const initialPrice = priceFromSearch ? Number(priceFromSearch) : maxPrice;
    setPriceRange([0, initialPrice]);
    setDisplayPrice(initialPrice);
  }, [searchParams]);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesPrice = product.price <= priceRange[1];
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    });

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'relevance':
      default:
        // Default sorting is by relevance (ID in this case)
        break;
    }
    return filtered;

  }, [products, category, priceRange, searchTerm, sortBy]);
  
  const handlePriceChange = (value: number[]) => {
    const newPrice = value[0];
    setPriceRange([0, newPrice]);
    setDisplayPrice(newPrice);
  };
  
  return (
    <div className="container mx-auto px-4 py-12">
        <header className="mb-12 text-center">
            <h1 className="font-headline text-4xl md:text-6xl mb-2">Our Products</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our collection of thoughtfully designed products for a modern lifestyle.
            </p>
        </header>

        <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div className="col-span-1 md:col-span-1">
              <Label htmlFor="category-select" className="text-sm font-medium">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category-select" className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat} className="capitalize">{cat.replace('-', ' ')}</SelectItem>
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
                value={[displayPrice]}
                onValueChange={handlePriceChange}
              />
            </div>
            <div className="col-span-1 md:col-span-1">
              <Label htmlFor="sort-by" className="text-sm font-medium">Sort by</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger id="sort-by" className="w-full">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="rating-desc">Highest Rated</SelectItem>
                    <SelectItem value="name-asc">Name: A to Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredAndSortedProducts.map((product) => (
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
