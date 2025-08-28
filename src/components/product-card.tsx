'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useCart } from '@/context/cart-context';
import { ShoppingCart, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-lg border-0 shadow-none transition-all duration-300 hover:shadow-lg group bg-transparent">
      <div className="relative overflow-hidden rounded-lg">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            width={600}
            height={600}
            className="aspect-square w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            data-ai-hint={product.images[0].aiHint}
          />
        </Link>
        {product.salePrice && (
            <Badge variant="destructive" className="absolute top-3 right-3">SALE</Badge>
        )}
        <div className="absolute bottom-3 left-3 right-3 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
            <Button onClick={handleAddToCart} className="w-full">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
        </div>
      </div>
      <CardContent className="p-4 flex-1">
        <div className='flex justify-between'>
            <p className="text-sm text-muted-foreground capitalize">{product.category.replace('-', ' ')}</p>
            <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
            <span className="text-sm text-muted-foreground">{product.rating.toFixed(1)}</span>
            </div>
        </div>
        <h3 className="mt-1 text-lg font-semibold leading-tight">
          <Link href={`/product/${product.slug}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
            {product.salePrice ? (
                <>
                    <p className="text-base font-semibold text-primary">PKR {product.salePrice.toFixed(2)}</p>
                    <p className="text-sm font-medium text-muted-foreground line-through">PKR {product.price.toFixed(2)}</p>
                </>
            ) : (
                <p className="text-base font-semibold">PKR {product.price.toFixed(2)}</p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
