import type { Metadata } from 'next';
import './globals.css';
import { cn } from "@/lib/utils";
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { CartProvider } from '@/context/cart-context';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  metadataBase: new URL('https://zerocommerce-lite.app'),
  title: {
    default: 'ZeroCommerce Lite - High-Quality Replica Watches & Perfumes',
    template: `%s | ZeroCommerce Lite`,
  },
  description: 'Discover premium master replica watches and luxury perfumes. We offer high-quality, elegant products with a focus on craftsmanship and affordability. Cash on delivery available in Pakistan.',
  keywords: ['replica watches', 'master replica', 'luxury perfume', 'e-commerce', 'cash on delivery', 'pakistan', 'rolex replica'],
  openGraph: {
    title: 'ZeroCommerce Lite - Premium Replicas',
    description: 'High-quality replica watches and perfumes at affordable prices.',
    url: 'https://zerocommerce-lite.app',
    siteName: 'ZeroCommerce Lite',
    locale: 'en_US',
    type: 'website',
  },
   twitter: {
    card: 'summary_large_image',
    title: 'ZeroCommerce Lite - Premium Replicas',
    description: 'High-quality replica watches and perfumes at affordable prices.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <CartProvider>
            <div className="relative flex min-h-dvh flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <Toaster />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
