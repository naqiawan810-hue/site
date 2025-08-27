import { LogoIcon } from './icons';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <LogoIcon className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-xl">ZeroCommerce Lite</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Curated essentials for a mindful, modern life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary-foreground">About Us</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary-foreground">Contact</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary-foreground">FAQ</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary-foreground">Shipping & Returns</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-headline text-lg mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@zerocommerce.lite</li>
              <li>+1 (234) 567-890</li>
              <li>123 Minimalist Lane, Simple City</li>
            </ul>
          </div>
          
          {/* Social Media & Payment */}
          <div>
            <h4 className="font-headline text-lg mb-4">Follow Us</h4>
            <div className="flex space-x-4 mb-6">
                <Link href="#" className="text-muted-foreground hover:text-primary-foreground"><Facebook /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary-foreground"><Twitter /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary-foreground"><Instagram /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary-foreground"><Linkedin /></Link>
            </div>
            <h4 className="font-headline text-lg mb-4">Payment Methods</h4>
             <div className="flex space-x-2">
                <div className="w-10 h-6 bg-gray-300 rounded-sm"></div>
                <div className="w-10 h-6 bg-gray-300 rounded-sm"></div>
                <div className="w-10 h-6 bg-gray-300 rounded-sm"></div>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ZeroCommerce Lite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
