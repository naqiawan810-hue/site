
import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    slug: 'classic-chronograph-watch',
    name: 'Classic Chronograph Watch',
    description: 'A timeless chronograph watch with a stainless steel case and genuine leather strap. Perfect for any occasion.',
    price: 249.99,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch1/600/600', alt: 'Classic Chronograph Watch', aiHint: 'chronograph watch' },
      { src: 'https://picsum.photos/seed/watch2/600/600', alt: 'Side view of the watch', aiHint: 'chronograph watch side' },
      { src: 'https://picsum.photos/seed/watch3/600/600', alt: 'Watch on a wrist', aiHint: 'watch wrist' },
    ],
    rating: 4.8,
  },
  {
    id: '13',
    slug: 'rolex-submariner',
    name: 'Rolex Submariner',
    description: 'The Rolex Submariner is a line of sport watches designed for diving and known for their resistance to water and corrosion.',
    price: 5712.86,
    salePrice: 3999,
    category: 'watches',
    images: [
      { src: 'https://i.imgur.com/gJ4wV5F.png', alt: 'Rolex Submariner', aiHint: 'rolex watch' },
      { src: 'https://picsum.photos/seed/rolex2/600/600', alt: 'Rolex Submariner on a wrist', aiHint: 'watch wrist' },
    ],
    rating: 5.0,
  },
  {
    id: '2',
    slug: 'modern-digital-watch',
    name: 'Modern Digital Watch',
    description: 'A sleek digital watch with a minimalist design, featuring a backlit display and a comfortable silicone strap.',
    price: 79.99,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch4/600/600', alt: 'Modern Digital Watch on a colorful background', aiHint: 'digital watch' },
      { src: 'https://picsum.photos/seed/watch5/600/600', alt: 'Close-up of the digital display', aiHint: 'digital display watch' },
    ],
    rating: 4.9,
  },
  {
    id: '3',
    slug: 'luxury-gold-plated-watch',
    name: 'Luxury Gold-Plated Watch',
    description: 'An elegant gold-plated watch that exudes luxury. Features a mother-of-pearl dial and a polished bracelet.',
    price: 450.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch6/600/600', alt: 'Luxury Gold-Plated Watch', aiHint: 'gold watch' },
      { src: 'https://picsum.photos/seed/watch7/600/600', alt: 'Detail of the gold watch face', aiHint: 'luxury watch face' },
    ],
    rating: 4.7,
  },
  {
    id: '4',
    slug: 'titanium-sport-watch',
    name: 'Titanium Sport Watch',
    description: 'A durable and lightweight sport watch made from titanium. Water-resistant and perfect for an active lifestyle.',
    price: 199.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch8/600/600', alt: 'Titanium sport watch', aiHint: 'sport watch' },
      { src: 'https://picsum.photos/seed/watch9/600/600', alt: 'Sport watch in an active setting', aiHint: 'watch action' },
    ],
    rating: 4.9,
  },
  {
    id: '5',
    slug: 'minimalist-leather-watch',
    name: 'Minimalist Leather Watch',
    description: 'A simple and elegant watch with a clean dial and a genuine leather strap. The epitome of minimalist design.',
    price: 135.50,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch10/600/600', alt: 'Minimalist leather watch', aiHint: 'minimalist watch' },
    ],
    rating: 4.6,
  },
  {
    id: '6',
    slug: 'vintage-field-watch',
    name: 'Vintage Field Watch',
    description: 'A rugged and reliable field watch inspired by military designs. Features a canvas strap and luminous hands.',
    price: 119.99,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch11/600/600', alt: 'Vintage field watch', aiHint: 'field watch' },
      { src: 'https://picsum.photos/seed/watch12/600/600', alt: 'Field watch on a map', aiHint: 'watch map' },
    ],
    rating: 4.8,
  },
  {
    id: '7',
    slug: 'ocean-breeze-eau-de-parfum',
    name: 'Ocean Breeze Eau de Parfum',
    description: 'A fresh and invigorating fragrance that captures the essence of a sea breeze with notes of citrus and sandalwood.',
    price: 88.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume1/600/600', alt: 'Bottle of Ocean Breeze perfume', aiHint: 'perfume bottle' },
    ],
    rating: 4.7,
  },
  {
    id: '8',
    slug: 'midnight-jasmine-perfume-oil',
    name: 'Midnight Jasmine Perfume Oil',
    description: 'A rich and intoxicating perfume oil with the deep, floral scent of jasmine blooming at midnight.',
    price: 62.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume2/600/600', alt: 'Bottle of Midnight Jasmine perfume oil', aiHint: 'perfume oil' },
    ],
    rating: 4.9,
  },
  {
    id: '9',
    slug: 'sandalwood-and-vanilla-cologne',
    name: 'Sandalwood & Vanilla Cologne',
    description: 'A warm and sensual cologne with dominant notes of creamy sandalwood and sweet vanilla. Unisex fragrance.',
    price: 95.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume3/600/600', alt: 'Bottle of Sandalwood & Vanilla cologne', aiHint: 'cologne bottle' },
    ],
    rating: 4.9,
  },
  {
    id: '10',
    slug: 'rose-petal-essence',
    name: 'Rose Petal Essence',
    description: 'A delicate and romantic fragrance made from pure rose petal essence. Light, floral, and timeless.',
    price: 110.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume4/600/600', alt: 'Bottle of Rose Petal Essence', aiHint: 'rose perfume' },
    ],
    rating: 4.8,
  },
  {
    id: '11',
    slug: 'citrus-grove-solid-perfume',
    name: 'Citrus Grove Solid Perfume',
    description: 'A bright and zesty solid perfume with notes of lemon, orange, and grapefruit. Perfect for travel.',
    price: 42.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume5/600/600', alt: 'Citrus Grove solid perfume tin', aiHint: 'solid perfume' },
      { src: 'https://picsum.photos/seed/perfume6/600/600', alt: 'Solid perfume with citrus fruits', aiHint: 'perfume citrus' },
    ],
    rating: 4.7,
  },
  {
    id: '12',
    slug: 'spiced-amber-eau-de-toilette',
    name: 'Spiced Amber Eau de Toilette',
    description: 'A warm and spicy fragrance with notes of amber, cinnamon, and clove. Perfect for autumn and winter.',
    price: 78.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume7/600/600', alt: 'Bottle of Spiced Amber eau de toilette', aiHint: 'amber perfume' },
    ],
    rating: 4.8,
  },
];

export function getProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(category: string, currentProductId: string): Product[] {
  return products.filter(p => p.category === category && p.id !== currentProductId).slice(0, 4);
}
