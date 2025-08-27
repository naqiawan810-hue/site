import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-headline text-4xl md:text-6xl mb-4">About ZeroCommerce Lite</h1>
          <p className="text-lg text-muted-foreground mb-6">
            We believe in the power of simplicity. In a world cluttered with excess, ZeroCommerce Lite offers a curated collection of products that are not only beautiful and functional but also mindful and sustainable.
          </p>
          <div className="space-y-4 text-foreground">
            <p>
              Our mission is to bring you items that enhance your life without overwhelming it. Each product in our store is selected with intention, focusing on quality craftsmanship, timeless design, and ethical production. We partner with artisans and makers who share our values, ensuring that every purchase supports a more sustainable and equitable world.
            </p>
            <p>
              From handcrafted kitchenware to minimalist office supplies, our collection is designed to inspire a more intentional way of living. We invite you to explore our products and discover the beauty of less.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg shadow-lg">
          <Image
            src="https://picsum.photos/seed/aboutus/800/900"
            alt="A minimalist workspace"
            width={800}
            height={900}
            className="w-full h-full object-cover"
            data-ai-hint="minimalist workspace"
          />
        </div>
      </div>
    </div>
  );
}
