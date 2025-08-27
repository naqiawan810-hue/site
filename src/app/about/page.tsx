import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Leaf, Lightbulb, Users, Heart, ShoppingBag, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about the story, mission, and values behind ZeroCommerce Lite.',
};

const values = [
    {
        icon: <Leaf className="h-10 w-10 text-primary" />,
        title: 'Sustainability',
        description: 'We are committed to using eco-friendly materials and ethical sourcing to minimize our environmental impact.',
    },
    {
        icon: <Heart className="h-10 w-10 text-primary" />,
        title: 'Quality Craftsmanship',
        description: 'Every product is designed with intention and crafted to last, ensuring timeless quality and functionality.',
    },
    {
        icon: <Lightbulb className="h-10 w-10 text-primary" />,
        title: 'Minimalist Design',
        description: 'We believe in the power of simplicity. Our curated collection features clean lines and a modern aesthetic.',
    },
];

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
        <Image
          src="https://picsum.photos/seed/about-hero/1920/1080"
          alt="Abstract minimalist background"
          fill
          className="object-cover"
          data-ai-hint="abstract minimalist"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="relative z-10 p-4 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Less, but better.</h1>
          <p className="text-xl md:text-2xl opacity-90">
            Discover a more intentional way of living with thoughtfully designed products for your home and life.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="overflow-hidden rounded-lg shadow-lg">
                <Image
                    src="https://picsum.photos/seed/founder/800/900"
                    alt="A minimalist workspace"
                    width={800}
                    height={900}
                    className="w-full h-full object-cover"
                    data-ai-hint="minimalist workspace"
                />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Our Story</h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  ZeroCommerce Lite was born from a simple idea: that the items we bring into our lives should be beautiful, functional, and mindful. In a world of endless consumption, we felt a calling to curate a collection that prioritizes quality over quantity.
                </p>
                <p>
                  Founded in 2022 by a small team of designers and sustainability advocates, we started by partnering with local artisans who shared our vision. Our journey has been one of intentional growth, always staying true to our core belief that a simpler life is a richer life.
                </p>
                <p>
                    We invite you to join us on this journey to a more considered lifestyle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Our Mission</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-16">
            To inspire a more intentional life by providing high-quality, sustainable, and beautifully designed products that bring joy and simplicity to everyday moments.
          </p>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col items-center">
                {value.icon}
                <h3 className="text-2xl my-4 font-semibold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Meet Our Founder</h2>
            <div className="max-w-md mx-auto">
                <Card className="text-left">
                    <CardContent className="p-8">
                        <Image 
                            src="https://picsum.photos/seed/team1/400/400"
                            alt="Jane Doe, Founder"
                            width={120}
                            height={120}
                            className="rounded-full float-left mr-6 mb-4"
                            data-ai-hint="professional headshot"
                        />
                        <h3 className="text-2xl font-bold">Jane Doe</h3>
                        <p className="text-primary font-semibold mb-3">Founder & CEO</p>
                        <p className="text-muted-foreground">
                            Jane is a passionate designer and advocate for sustainable living. She founded ZeroCommerce Lite to share her love for minimalist aesthetics and conscious consumerism with the world.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Recognized for Our Commitment</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-muted-foreground">
            <div className="text-center">
                <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
                <p className="font-semibold">Eco-Excellence Award 2023</p>
            </div>
            <p className="text-3xl font-bold tracking-tight">Design Weekly</p>
            <p className="text-3xl font-bold tracking-tight">Minimalist Mag</p>
            <div className="text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                <p className="font-semibold">50,000+ Happy Customers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Ready to Live More Intentionally?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our curated collection and find the perfect pieces to simplify and beautify your life.
          </p>
          <Button asChild size="lg">
            <Link href="/products">
                <ShoppingBag className="mr-2 h-5 w-5"/>
                Shop All Products
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
