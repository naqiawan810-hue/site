import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    slug: 'ergonomic-ceramic-mug',
    name: 'Ergonomic Ceramic Mug',
    description: 'A beautifully crafted ceramic mug with an ergonomic handle for a comfortable grip. Perfect for your morning coffee or evening tea.',
    price: 24.99,
    category: 'kitchen',
    images: [
      { src: 'https://picsum.photos/seed/mug1/600/600', alt: 'White ceramic mug', aiHint: 'ceramic mug' },
      { src: 'https://picsum.photos/seed/mug2/600/600', alt: 'Side view of the mug', aiHint: 'ceramic mug side' },
      { src: 'https://picsum.photos/seed/mug3/600/600', alt: 'Mug with coffee', aiHint: 'mug coffee' },
    ],
    rating: 4.8,
  },
  {
    id: '2',
    slug: 'minimalist-desk-lamp',
    name: 'Minimalist Desk Lamp',
    description: 'Illuminate your workspace with this sleek, minimalist desk lamp. Features adjustable brightness and a modern design.',
    price: 79.99,
    category: 'office',
    images: [
      { src: 'https://picsum.photos/seed/lamp1/600/600', alt: 'Minimalist desk lamp on a desk', aiHint: 'desk lamp' },
      { src: 'https://picsum.photos/seed/lamp2/600/600', alt: 'Lamp shining on a book', aiHint: 'desk lamp book' },
    ],
    rating: 4.9,
  },
  {
    id: '3',
    slug: 'recycled-glass-vase',
    name: 'Recycled Glass Vase',
    description: 'A stunning vase made from 100% recycled glass. Its unique shape and subtle tint make it a beautiful centerpiece.',
    price: 45.00,
    category: 'home-decor',
    images: [
      { src: 'https://picsum.photos/seed/vase1/600/600', alt: 'Recycled glass vase', aiHint: 'glass vase' },
      { src: 'https://picsum.photos/seed/vase2/600/600', alt: 'Vase with flowers', aiHint: 'vase flowers' },
    ],
    rating: 4.7,
  },
  {
    id: '4',
    slug: 'organic-cotton-throw-blanket',
    name: 'Organic Cotton Throw Blanket',
    description: 'Cozy up with this ultra-soft throw blanket made from 100% organic cotton. Perfect for any season.',
    price: 120.00,
    category: 'living-room',
    images: [
      { src: 'https://picsum.photos/seed/blanket1/600/600', alt: 'Folded cotton throw blanket', aiHint: 'cotton blanket' },
      { src: 'https://picsum.photos/seed/blanket2/600/600', alt: 'Blanket draped over a sofa', aiHint: 'blanket sofa' },
    ],
    rating: 4.9,
  },
  {
    id: '5',
    slug: 'bamboo-serving-tray',
    name: 'Bamboo Serving Tray',
    description: 'A lightweight and durable serving tray made from sustainable bamboo. Ideal for serving drinks or breakfast in bed.',
    price: 35.50,
    category: 'kitchen',
    images: [
      { src: 'https://picsum.photos/seed/tray1/600/600', alt: 'Bamboo serving tray', aiHint: 'bamboo tray' },
    ],
    rating: 4.6,
  },
  {
    id: '6',
    slug: 'leather-bound-journal',
    name: 'Leather-Bound Journal',
    description: 'Capture your thoughts and ideas in this elegant leather-bound journal with high-quality paper.',
    price: 39.99,
    category: 'office',
    images: [
      { src: 'https://picsum.photos/seed/journal1/600/600', alt: 'Leather-bound journal', aiHint: 'leather journal' },
      { src: 'https://picsum.photos/seed/journal2/600/600', alt: 'Open journal with a pen', aiHint: 'open journal' },
    ],
    rating: 4.8,
  },
  {
    id: '7',
    slug: 'scented-soy-candle',
    name: 'Scented Soy Candle',
    description: 'Create a relaxing ambiance with this hand-poured soy candle. Available in various natural scents.',
    price: 28.00,
    category: 'home-decor',
    images: [
      { src: 'https://picsum.photos/seed/candle1/600/600', alt: 'Scented soy candle in a glass jar', aiHint: 'soy candle' },
    ],
    rating: 4.7,
  },
  {
    id: '8',
    slug: 'walnut-wood-coasters',
    name: 'Walnut Wood Coasters',
    description: 'Protect your surfaces with this set of four stylish coasters, crafted from solid walnut wood.',
    price: 32.00,
    category: 'living-room',
    images: [
      { src: 'https://picsum.photos/seed/coasters1/600/600', alt: 'Set of four walnut wood coasters', aiHint: 'wood coasters' },
    ],
    rating: 4.9,
  },
  {
    id: '9',
    slug: 'stainless-steel-water-bottle',
    name: 'Stainless Steel Water Bottle',
    description: 'Stay hydrated with this insulated stainless steel water bottle. Keeps drinks cold for 24 hours or hot for 12.',
    price: 30.00,
    category: 'lifestyle',
    images: [
      { src: 'https://picsum.photos/seed/bottle1/600/600', alt: 'Stainless steel water bottle', aiHint: 'water bottle' },
    ],
    rating: 4.9,
  },
  {
    id: '10',
    slug: 'linen-tote-bag',
    name: 'Linen Tote Bag',
    description: 'A versatile and durable tote bag made from high-quality linen. Perfect for shopping or daily use.',
    price: 55.00,
    category: 'lifestyle',
    images: [
      { src: 'https://picsum.photos/seed/tote1/600/600', alt: 'Linen tote bag', aiHint: 'linen tote' },
    ],
    rating: 4.8,
  },
  {
    id: '11',
    slug: 'ceramic-planter-pot',
    name: 'Ceramic Planter Pot',
    description: 'A minimalist ceramic planter pot with a drainage hole and saucer. Available in three sizes.',
    price: 42.00,
    category: 'home-decor',
    images: [
      { src: 'https://picsum.photos/seed/planter1/600/600', alt: 'White ceramic planter pot', aiHint: 'ceramic planter' },
      { src: 'https://picsum.photos/seed/planter2/600/600', alt: 'Planter with a small plant', aiHint: 'planter plant' },
    ],
    rating: 4.7,
  },
  {
    id: '12',
    slug: 'felt-desk-mat',
    name: 'Felt Desk Mat',
    description: 'A soft and durable felt desk mat that protects your desk and provides a smooth surface for your mouse.',
    price: 38.00,
    category: 'office',
    images: [
      { src: 'https://picsum.photos/seed/mat1/600/600', alt: 'Grey felt desk mat', aiHint: 'desk mat' },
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
