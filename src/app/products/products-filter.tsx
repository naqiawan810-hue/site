'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

interface ProductsFilterProps {
    categories: string[];
    maxPrice: number;
}

export function ProductsFilter({ categories, maxPrice }: ProductsFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [price, setPrice] = useState(searchParams.get('price') ? Number(searchParams.get('price')) : maxPrice);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');

  const [displayPrice, setDisplayPrice] = useState(price);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (category === 'all') {
        params.delete('category');
    } else {
        params.set('category', category);
    }
    
    if (price === maxPrice) {
        params.delete('price');
    } else {
        params.set('price', String(price));
    }

    if (sortBy === 'relevance') {
        params.delete('sort');
    } else {
        params.set('sort', sortBy);
    }
    
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [category, price, sortBy, pathname, router, searchParams, maxPrice]);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setPrice(searchParams.get('price') ? Number(searchParams.get('price')) : maxPrice);
    setSortBy(searchParams.get('sort') || 'relevance');
  }, [searchParams, maxPrice]);

  const handlePriceChange = (value: number[]) => {
    setDisplayPrice(value[0]);
  };
  
  const handlePriceCommit = (value: number[]) => {
    setPrice(value[0]);
  };

  return (
    <div className="mb-12 p-6 rounded-lg border bg-card">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
        <div className="col-span-1 md:col-span-1">
          <Label htmlFor="category-select" className="text-sm font-medium mb-2 block">Category</Label>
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
          <Label htmlFor="price-slider" className="text-sm font-medium mb-2 block">
            Max Price: PKR {displayPrice.toFixed(2)}
          </Label>
          <Slider
            id="price-slider"
            max={maxPrice}
            step={1}
            value={[displayPrice]}
            onValueChange={handlePriceChange}
            onValueCommit={handlePriceCommit}
          />
        </div>
        <div className="col-span-1 md:col-span-1">
          <Label htmlFor="sort-by" className="text-sm font-medium mb-2 block">Sort by</Label>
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
    </div>
  );
}
