import { LogoIcon } from './icons';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <LogoIcon className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-xl">ZeroCommerce Lite</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Curated essentials for a mindful, modern life. High-quality, sustainable products for a better way of living.
            </p>
            <div className="flex space-x-4 mt-6">
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Facebook size={20} /></a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
          
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-headline text-base font-semibold mb-4">Shop</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">All Products</Link></li>
                <li><Link href="/category" className="text-muted-foreground hover:text-primary transition-colors">Categories</Link></li>
                <li><Link href="/products?sort=relevance" className="text-muted-foreground hover:text-primary transition-colors">New Arrivals</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline text-base font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
                <li><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline text-base font-semibold mb-4">Legal</h4>
              <ul className="space-y-3 text-sm">
                  <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">Shipping and Returns</Link></li>
                  <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
                  <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground order-2 md:order-1">
                &copy; {new Date().getFullYear()} ZeroCommerce Lite. All rights reserved.
            </p>
            <div className="order-1 md:order-2">
                <form className="flex w-full max-w-sm items-center space-x-2">
                    <Input type="email" placeholder="Subscribe to our newsletter" className="bg-secondary border-none" />
                    <Button type="submit">Subscribe</Button>
                </form>
            </div>
        </div>
      </div>
    </footer>
  );
}
