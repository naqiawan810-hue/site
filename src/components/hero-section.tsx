'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const slides = [
  {
    image: 'https://picsum.photos/seed/hero1/1920/1080',
    aiHint: 'minimalist living room',
    headline: 'Design Your Life, Simply.',
    subheading: 'Discover curated pieces for a mindful, modern home.',
    cta: 'Shop Home Decor',
    href: '/?category=home-decor',
  },
  {
    image: 'https://picsum.photos/seed/hero2/1920/1080',
    aiHint: 'modern kitchenware',
    headline: 'Elevate Your Everyday',
    subheading: 'Functional beauty for your kitchen and dining experience.',
    cta: 'Explore Kitchenware',
    href: '/?category=kitchen',
  },
  {
    image: 'https://picsum.photos/seed/hero3/1920/1080',
    aiHint: 'organized workspace',
    headline: 'Work in Style',
    subheading: 'Create a productive and inspiring workspace.',
    cta: 'Discover Office Essentials',
    href: '/?category=office',
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            'absolute inset-0 transition-opacity duration-1000 ease-in-out',
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          )}
        >
          <Image
            src={slide.image}
            alt={slide.headline}
            fill
            className="object-cover"
            priority={index === 0}
            data-ai-hint={slide.aiHint}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
        <div className="max-w-3xl">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl mb-4 leading-tight">
            {slides[currentSlide].headline}
          </h1>
          <p className="text-lg md:text-2xl mb-8 opacity-90">
            {slides[currentSlide].subheading}
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href={slides[currentSlide].href}>{slides[currentSlide].cta}</Link>
          </Button>
        </div>
      </div>
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full p-2 bg-white/20 text-white hover:bg-white/40 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
      >
        <ArrowLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full p-2 bg-white/20 text-white hover:bg-white/40 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
      >
        <ArrowRight className="h-6 w-6" />
      </button>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
              <button key={index} onClick={() => setCurrentSlide(index)} className={cn("h-2 w-2 rounded-full transition-all", index === currentSlide ? "bg-white w-6" : "bg-white/50")}></button>
          ))}
      </div>
    </section>
  );
}
