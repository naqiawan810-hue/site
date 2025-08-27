'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { useCart } from '@/context/cart-context';
import { ShoppingCart, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-lg group">
      <CardHeader className="p-0 relative">
        <Link href={`/product/${product.slug}`} className="block overflow-hidden">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            width={600}
            height={600}
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.images[0].aiHint}
          />
        </Link>
         <Button variant="secondary" className="absolute top-3 right-3 h-auto p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          Quick View
        </Button>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-1 text-lg font-headline leading-tight">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </CardTitle>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30'
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.rating})</span>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
        <Button onClick={handleAddToCart} size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
