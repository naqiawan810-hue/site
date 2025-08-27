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
  { href: '/?category=all', label: 'Products' },
  { href: '/?category=kitchen', label: 'Categories' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');

  useEffect(() => {
    // Close mobile menu on pathname change
    setMobileMenuOpen(false);
  }, [pathname, searchParams]);
  
  // Update search term if it changes in URL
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
    // if on a different page, navigate to home to show search results
    if (pathname !== '/') {
      router.push(`/?${params.toString()}`);
    } else {
      // otherwise just update the query params
      router.replace(`/?${params.toString()}`, { scroll: false });
    }
  };

  const getLinkClass = (href: string) => {
    const isHome = href === '/';
    const currentCategory = searchParams.get('category');

    let isActive = isHome ? pathname === href && !currentCategory : pathname.startsWith(href.split('?')[0]);
    
    if(href.includes('?category=')) {
        const linkCategory = new URLSearchParams(href.split('?')[1]).get('category');
        isActive = currentCategory === linkCategory;
        if(linkCategory === 'all' && pathname==='/' && currentCategory) isActive = true;
    }

    return cn('transition-colors hover:text-foreground/80', {
      'text-foreground': isActive,
      'text-foreground/60': !isActive,
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* Mobile Menu & Logo */}
        <div className="flex items-center md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <LogoIcon className="h-6 w-6" />
                    <span className="font-bold font-headline">ZeroCommerce Lite</span>
                </Link>
                <div className="my-4 h-px w-full bg-border" />
                <div className="flex flex-col space-y-4">
                    {navLinks.map(({ href, label }) => (
                    <Link
                        key={href+label}
                        href={href}
                        className={`text-lg ${getLinkClass(href) === 'text-foreground' ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}
                    >
                        {label}
                    </Link>
                    ))}
                </div>
              </SheetContent>
            </Sheet>
            <Link href="/" className="flex items-center space-x-2">
              <LogoIcon className="h-6 w-6" />
              <span className="font-bold font-headline">ZeroCommerce Lite</span>
            </Link>
        </div>
        
        {/* Desktop Logo & Nav */}
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <LogoIcon className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block font-headline">ZeroCommerce Lite</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
              <Link key={href+label} href={href} className={getLinkClass(href)}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Search Bar */}
        <div className="flex flex-1 items-center justify-center md:justify-center">
          <div className="w-full max-w-sm">
             <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-9 h-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </form>
          </div>
        </div>

        {/* Right side icons */}
        <div className="flex items-center justify-end space-x-2 md:space-x-4">
          <div className="hidden md:flex items-center space-x-2 text-sm font-medium">
             <Link href="#" className={getLinkClass('/login')}>Login</Link>
             <span className="text-foreground/30">/</span>
             <Link href="#" className={getLinkClass('/register')}>Register</Link>
          </div>
          <CartSheet>
            <Button variant="ghost" className="relative h-9 w-9 p-0">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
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
