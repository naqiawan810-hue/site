
'use client';

import { Metadata } from 'next';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, Lock, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/cart-context';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';


const formSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    address: z.string().min(1, "Address is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    zip: z.string().min(1, "ZIP code is required"),
    phone: z.string().min(1, "A phone number is required for COD"),
});

type FormValues = z.infer<typeof formSchema>;

export default function CheckoutPage() {
    const { cartItems, cartTotal, clearCart } = useCart();
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            address: '',
            city: '',
            state: '',
            zip: '',
            phone: '',
        }
    });
    
    const shippingCost = 0.00;
    const taxes = 0.00;
    const grandTotal = cartTotal + shippingCost + taxes;

    const onSubmit: SubmitHandler<FormValues> = (data) => {
        // In a real app, you would not expose your phone number like this.
        // You would send this data to a server, which then uses the WhatsApp Business API.
        const WABusinessNumber = '923302546767'; // IMPORTANT: Replace with your WhatsApp Business number

        let message = `*New COD Order Received*\n\n`;
        message += `*Customer Details:*\n`;
        message += `Name: ${data.firstName} ${data.lastName}\n`;
        message += `Phone: ${data.phone}\n`;
        message += `Address: ${data.address}, ${data.city}, ${data.state} ${data.zip}\n\n`;

        message += `*Order Summary:*\n`;
        cartItems.forEach(item => {
            message += `- ${item.product.name} (x${item.quantity}) - PKR ${((item.product.salePrice ?? item.product.price) * item.quantity).toFixed(2)}\n`;
        });
        message += `\n*Total: PKR ${grandTotal.toFixed(2)}* (Cash on Delivery)`;

        const whatsappUrl = `https://wa.me/${WABusinessNumber}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        // Clear the cart and redirect the user
        clearCart();
        toast({
            title: "Order Placed!",
            description: "Your order has been placed. We will contact you shortly to confirm.",
        });
        router.push('/');
    };

    return (
        <div className="bg-secondary/50">
            <div className="container mx-auto px-4 py-16 md:py-24">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Secure Checkout</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        You're just a few steps away from completing your order.
                    </p>
                </header>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-2xl">Shipping Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="firstName"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>First Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="John" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="lastName"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Last Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Doe" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                     <FormField
                                        control={form.control}
                                        name="address"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Address</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="123 Minimalist Lane" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="grid sm:grid-cols-3 gap-4">
                                         <FormField
                                            control={form.control}
                                            name="city"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>City</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="New York" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                         <FormField
                                            control={form.control}
                                            name="state"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>State</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="NY" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                         <FormField
                                            control={form.control}
                                            name="zip"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>ZIP Code</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="10001" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Phone Number (for COD confirmation)</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="+1 234 567 890" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </CardContent>
                            </Card>
                            <Card className="mt-8">
                                 <CardHeader>
                                    <CardTitle className="text-2xl">Payment Details</CardTitle>
                                    <CardDescription className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                                        <Lock className="w-4 h-4" />
                                        <span>Cash on Delivery (COD)</span>
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                   <div className="p-4 bg-secondary/70 rounded-lg text-center">
                                       <p className="text-muted-foreground">You will pay in cash upon delivery of your order. Please ensure you have the exact amount.</p>
                                   </div>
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
                                        {cartItems.map(item => (
                                            <div key={item.product.id} className="flex justify-between items-center text-sm">
                                                <span>{item.product.name} x{item.quantity}</span>
                                                <span>PKR {((item.product.salePrice ?? item.product.price) * item.quantity).toFixed(2)}</span>
                                            </div>
                                        ))}
                                        <Separator />
                                        <div className="flex justify-between">
                                            <span>Subtotal</span>
                                            <span>PKR {cartTotal.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Shipping</span>
                                            <span>{shippingCost > 0 ? `PKR ${shippingCost.toFixed(2)}` : 'Free'}</span>
                                        </div>
                                         <div className="flex justify-between text-muted-foreground">
                                            <span>Taxes</span>
                                            <span>{taxes > 0 ? `PKR ${taxes.toFixed(2)}` : 'Calculated at next step'}</span>
                                        </div>
                                        <Separator />
                                        <div className="flex justify-between font-bold text-lg">
                                            <span>Total</span>
                                            <span>PKR {grandTotal.toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <Button type="submit" className="w-full mt-6" size="lg" disabled={cartItems.length === 0 || form.formState.isSubmitting}>
                                      {form.formState.isSubmitting ? 'Placing Order...' : 'Place Order (COD)'} <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                    <p className="text-xs text-muted-foreground text-center mt-4">By placing your order, you agree to our terms and conditions.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}
