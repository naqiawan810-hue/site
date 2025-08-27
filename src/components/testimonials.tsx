'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah L.',
    photo: 'https://picsum.photos/seed/person1/100/100',
    aiHint: 'happy customer',
    rating: 5,
    quote: 'The quality of the products is outstanding. My home has never looked better. The minimalist design philosophy is truly reflected in every item.',
  },
  {
    name: 'Michael B.',
    photo: 'https://picsum.photos/seed/person2/100/100',
    aiHint: 'satisfied customer',
    rating: 5,
    quote: 'Shopping here was a breeze. Fast shipping and the items were even more beautiful in person. The ergonomic mug is my new favorite.',
  },
  {
    name: 'Jessica P.',
    photo: 'https://picsum.photos/seed/person3/100/100',
    aiHint: 'smiling customer',
    rating: 4,
    quote: "I love the brand's focus on sustainability. It feels good to buy products that are both beautiful and consciously made. Highly recommend!",
  },
    {
    name: 'David C.',
    photo: 'https://picsum.photos/seed/person4/100/100',
    aiHint: 'customer portrait',
    rating: 5,
    quote: "The desk lamp I ordered has completely transformed my workspace. It's sleek, functional, and provides the perfect lighting.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl md:text-4xl text-center mb-12">What Our Customers Say</h2>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col">
                    <CardContent className="flex flex-col items-center text-center p-6 flex-1">
                      <Image
                        src={testimonial.photo}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="rounded-full mb-4"
                        data-ai-hint={testimonial.aiHint}
                      />
                      <p className="text-muted-foreground flex-1">"{testimonial.quote}"</p>
                      <div className="mt-4">
                        <div className="flex justify-center mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="font-semibold font-headline text-lg">{testimonial.name}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
