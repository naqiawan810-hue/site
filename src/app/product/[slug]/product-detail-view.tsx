'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductImageGallery } from '@/components/product-image-gallery';
import { useCart } from '@/context/cart-context';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Star, ShieldCheck, Truck, Undo2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProductDetailView({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddToCart = () => {
    if (quantity > 0) {
      addToCart(product, quantity);
    }
  };
  
  const handleBuyNow = () => {
    if (quantity > 0) {
      addToCart(product, quantity);
      router.push('/checkout');
    }
  };

  return (
    <div className="container mx-auto px-4 pb-16 md:pb-24">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        <ProductImageGallery images={product.images} />
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">{product.name}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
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
            <div className="flex items-baseline gap-3 mb-6">
                {product.salePrice ? (
                    <>
                        <p className="text-3xl font-semibold text-primary">PKR {product.salePrice.toFixed(2)}</p>
                        <p className="text-xl font-medium text-muted-foreground line-through">PKR {product.price.toFixed(2)}</p>
                    </>
                ) : (
                    <p className="text-3xl font-semibold text-primary">PKR {product.price.toFixed(2)}</p>
                )}
            </div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded-md">
                <Button variant="ghost" size="icon" className="h-11 w-11 rounded-r-none" onClick={() => setQuantity(q => Math.max(1, q-1))}>-</Button>
                <Input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-16 h-11 text-center border-x border-y-0 rounded-none focus-visible:ring-0"
                aria-label="Quantity"
                />
                <Button variant="ghost" size="icon" className="h-11 w-11 rounded-l-none" onClick={() => setQuantity(q => q+1)}>+</Button>
            </div>
            <Button onClick={handleAddToCart} size="lg" className="flex-1">
              Add to Cart
            </Button>
          </div>
          
          <Button onClick={handleBuyNow} variant="secondary" size="lg" className="w-full mb-6">
            Buy Now
          </Button>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground p-4 bg-secondary rounded-lg">
             <ShieldCheck className="h-5 w-5 text-primary" />
             <span>Secure transaction. Free 30-day returns.</span>
          </div>

          <Separator className="my-8" />

          <Accordion type="single" collapsible defaultValue="description" className="w-full">
            <AccordionItem value="description">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">Description</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {product.description}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="specifications">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">Specifications</AccordionTrigger>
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
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">Shipping & Returns</AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-4">
                <div className="flex items-center gap-4">
                  <Truck className="h-6 w-6 text-primary flex-shrink-0" />
                  <p>Free standard shipping on all orders over $50. Express shipping options available at checkout.</p>
                </div>
                 <div className="flex items-center gap-4">
                  <Undo2 className="h-6 w-6 text-primary flex-shrink-0" />
                  <p>We offer a 30-day return policy for unused items in their original packaging. Please visit our returns page for more information.</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

        </div>
      </div>
    </div>
  );
}
