
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CreditCard, Lock, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
    title: 'Checkout',
    description: 'Complete your purchase securely.',
};

export default function CheckoutPage() {
    const breadcrumbLinks = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'Checkout' },
    ];

    // Placeholder data
    const cartTotal = 4078.99;
    const shippingCost = 0.00;
    const taxes = 0.00;
    const grandTotal = cartTotal + shippingCost + taxes;

    return (
        <div className="bg-secondary/50">
            <div className="container mx-auto px-4 py-16 md:py-24">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Secure Checkout</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        You're just a few steps away from completing your order.
                    </p>
                </header>

                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-2xl">Shipping Information</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First Name</Label>
                                            <Input id="firstName" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last Name</Label>
                                            <Input id="lastName" placeholder="Doe" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input id="address" placeholder="123 Minimalist Lane" />
                                    </div>
                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="city">City</Label>
                                            <Input id="city" placeholder="New York" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="state">State</Label>
                                            <Input id="state" placeholder="NY" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="zip">ZIP Code</Label>
                                            <Input id="zip" placeholder="10001" />
                                        </div>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                        <Card className="mt-8">
                             <CardHeader>
                                <CardTitle className="text-2xl">Payment Details</CardTitle>
                                <CardDescription className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                                    <Lock className="w-4 h-4" />
                                    <span>All transactions are secure and encrypted.</span>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                               <form className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="card-number">Card Number</Label>
                                        <Input id="card-number" placeholder="•••• •••• •••• ••••" />
                                    </div>
                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <div className="space-y-2 sm:col-span-2">
                                            <Label htmlFor="expiration">Expiration Date</Label>
                                            <Input id="expiration" placeholder="MM / YY" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="cvc">CVC</Label>
                                            <Input id="cvc" placeholder="123" />
                                        </div>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="lg:col-span-1">
                        <Card className="sticky top-28">
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Shipping</span>
                                        <span>{shippingCost > 0 ? `$${shippingCost.toFixed(2)}` : 'Free'}</span>
                                    </div>
                                     <div className="flex justify-between text-muted-foreground">
                                        <span>Taxes</span>
                                        <span>{taxes > 0 ? `$${taxes.toFixed(2)}` : 'Calculated at next step'}</span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>${grandTotal.toFixed(2)}</span>
                                    </div>
                                </div>
                                <Button asChild className="w-full mt-6" size="lg">
                                  <Link href="/">
                                    Place Order <ArrowRight className="ml-2 h-5 w-5" />
                                  </Link>
                                </Button>
                                <p className="text-xs text-muted-foreground text-center mt-4">By placing your order, you agree to our terms and conditions.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
