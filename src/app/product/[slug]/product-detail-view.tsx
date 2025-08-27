'use client';

import { useState } from 'react';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductImageGallery } from '@/components/product-image-gallery';
import { useCart } from '@/context/cart-context';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Star, ShieldCheck } from 'lucide-react';

export default function ProductDetailView({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (quantity > 0) {
      addToCart(product, quantity);
    }
  };
  
  const handleBuyNow = () => {
    // In a real app, this would redirect to a checkout page
    if (quantity > 0) {
      addToCart(product, quantity);
      // router.push('/checkout');
      alert('Redirecting to checkout...');
    }
  };

  return (
    <div className="container mx-auto px-4 pb-12">
      <div className="grid md:grid-cols-2 gap-12">
        <ProductImageGallery images={product.images} />
        <div>
          <h1 className="font-headline text-4xl md:text-5xl mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">({product.rating.toFixed(1)} rating)</span>
          </div>
          <p className="text-3xl font-semibold mb-6 text-primary">${product.price.toFixed(2)}</p>
          
          <div className="flex items-center gap-4 mb-6">
            <Input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-20 h-11"
              aria-label="Quantity"
            />
            <Button onClick={handleAddToCart} size="lg" className="flex-1">
              Add to Cart
            </Button>
            <Button onClick={handleBuyNow} variant="secondary" size="lg" className="flex-1">
              Buy Now
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
             <ShieldCheck className="h-5 w-5 text-green-600" />
             <span>Secure transaction. Free 30-day returns.</span>
          </div>

          <Separator className="my-8" />

          <Accordion type="single" collapsible defaultValue="description" className="w-full">
            <AccordionItem value="description">
              <AccordionTrigger className="text-lg font-headline">Description</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {product.description}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="specifications">
              <AccordionTrigger className="text-lg font-headline">Specifications</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Material: High-quality sustainable materials</li>
                    <li>Dimensions: Varies by product</li>
                    <li>Weight: Varies by product</li>
                    <li>Origin: Ethically sourced and produced</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger className="text-lg font-headline">Shipping & Returns</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>Free standard shipping on all orders over $50. Express shipping options available at checkout.</p>
                <p>We offer a 30-day return policy for unused items in their original packaging. Please visit our returns page for more information.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

        </div>
      </div>
    </div>
  );
}
