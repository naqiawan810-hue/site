'use client';

import { useState } from 'react';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductImageGallery } from '@/components/product-image-gallery';
import { useCart } from '@/context/cart-context';
import { Separator } from '@/components/ui/separator';

export default function ProductDetailView({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (quantity > 0) {
      addToCart(product, quantity);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <ProductImageGallery images={product.images} />
        <div>
          <h1 className="font-headline text-4xl md:text-5xl mb-2">{product.name}</h1>
          <p className="text-3xl font-semibold mb-4 text-primary">${product.price.toFixed(2)}</p>
          <Separator className="my-6" />
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          <Separator className="my-6" />
          <div className="flex items-center gap-4">
            <Input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-20 h-10"
            />
            <Button onClick={handleAddToCart} size="lg" className="flex-1">
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
