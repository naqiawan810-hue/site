'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import { Trash2 } from 'lucide-react';

export function CartSheet({ children }: { children: React.ReactNode }) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="px-6">
          <SheetTitle className="font-headline text-2xl">Shopping Cart</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto">
          {cartItems.length > 0 ? (
            <ScrollArea className="h-full pr-6">
              <div className="flex flex-col gap-4 py-4">
                {cartItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-start gap-4">
                    <Image
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      width={80}
                      height={80}
                      className="rounded-md object-cover"
                      data-ai-hint={product.images[0].aiHint}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">PKR {(product.salePrice ?? product.price).toFixed(2)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Input
                          type="number"
                          min="1"
                          value={quantity}
                          onChange={(e) => updateQuantity(product.id, parseInt(e.target.value, 10))}
                          className="h-8 w-16"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Remove item</span>
                        </Button>
                      </div>
                    </div>
                    <p className="font-semibold">PKR {((product.salePrice ?? product.price) * quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <h3 className="font-headline text-xl">Your cart is empty</h3>
              <p className="text-muted-foreground">Add some products to get started!</p>
            </div>
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="border-t p-6">
            <div className="mb-4 flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>PKR {cartTotal.toFixed(2)}</span>
            </div>
            <div className="grid gap-2">
                <Button asChild className="w-full">
                  <Link href="/checkout">Checkout</Link>
                </Button>
                <Button variant="outline" className="w-full" onClick={clearCart}>Clear Cart</Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
