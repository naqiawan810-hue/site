'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LogoIcon } from './icons';
import { Menu, Search, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { CartSheet } from './cart-sheet';
import { useCart } from '@/context/cart-context';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/category', label: 'Categories' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, searchParams]);
  
  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchTerm) {
      params.set('search', searchTerm);
    } else {
      params.delete('search');
    }
    if (pathname !== '/products') {
      router.push(`/products?${params.toString()}`);
    } else {
      router.replace(`/products?${params.toString()}`, { scroll: false });
    }
  };

  const getLinkClass = (href: string) => {
    const isProductsPage = pathname.startsWith('/products');
    const isCategoryPage = pathname.startsWith('/category');
    
    let isActive = pathname === href;

    if (href === '/products' && isProductsPage) isActive = true;
    if (href === '/category' && isCategoryPage) isActive = true;

    return cn(
      'transition-colors hover:text-primary',
      isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
    );
  };

  return (
    <header className={cn(
      'sticky top-0 z-50 w-full transition-all duration-300',
      isScrolled ? 'border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60' : 'bg-transparent'
    )}>
      <div className="container flex h-20 items-center">
        <div className="flex items-center md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <LogoIcon className="h-6 w-6" />
                    <span className="font-bold font-headline text-lg">ZeroCommerce Lite</span>
                </Link>
                <div className="my-4 h-px w-full bg-border" />
                <div className="flex flex-col space-y-4">
                    {navLinks.map(({ href, label }) => (
                    <Link
                        key={href+label}
                        href={href}
                        className={`text-lg ${getLinkClass(href).includes('text-primary') ? 'text-primary font-semibold' : 'text-muted-foreground'}`}
                    >
                        {label}
                    </Link>
                    ))}
                </div>
              </SheetContent>
            </Sheet>
            <Link href="/" className="flex items-center space-x-2">
              <LogoIcon className="h-6 w-6" />
              <span className="font-bold font-headline text-lg">ZeroCommerce Lite</span>
            </Link>
        </div>
        
        <div className="mr-8 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <LogoIcon className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block font-headline text-lg">ZeroCommerce Lite</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
              <Link key={href+label} href={href} className={getLinkClass(href)}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end md:justify-center">
          <div className="w-full max-w-sm">
             <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full rounded-full bg-secondary pl-9 h-10 border-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </form>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-2 md:space-x-4 ml-4">
          <div className="hidden md:flex items-center space-x-2 text-sm font-medium">
             <Link href="#" className={getLinkClass('/login')}>Login</Link>
             <span className="text-foreground/30">/</span>
             <Link href="#" className={getLinkClass('/register')}>Register</Link>
          </div>
          <CartSheet>
            <Button variant="ghost" className="relative h-9 w-9 p-0">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Open cart</span>
            </Button>
          </CartSheet>
        </div>
      </div>
    </header>
  );
}
