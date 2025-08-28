
import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    slug: 'classic-chronograph-watch',
    name: 'Classic Chronograph Watch',
    description: 'Experience timeless elegance with the Classic Chronograph Watch. Featuring a polished stainless steel case, a sophisticated dial with three sub-dials for precision timing, and a genuine leather strap, this watch is the epitome of classic style. Its versatile design makes it the perfect accessory for both formal events and everyday wear, blending traditional craftsmanship with modern reliability.',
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
    description: 'A legendary timepiece, the Rolex Submariner is the quintessential diver\'s watch, renowned for its robust and functional design. Since its inception in 1953, it has been an icon in the world of horology. This model features a corrosion-resistant Oystersteel case, a unidirectional rotatable bezel with a Cerachrom insert, and the iconic Oyster bracelet. Water-resistant up to 300 metres (1,000 feet), it is a symbol of performance and prestige.',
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
    id: '14',
    slug: 'rolex-submariner-bluesy',
    name: 'Rolex Submariner \'Bluesy\'',
    description: 'An unmistakable icon, the Rolex Submariner "Bluesy" features a stunning combination of Oystersteel and 18 ct yellow gold. The royal blue dial, unidirectional rotatable bezel, and two-tone Oyster bracelet create a look of pure luxury and performance. A symbol of nautical excellence and timeless style, this watch is as comfortable in the deep sea as it is at a gala.',
    price: 5712.86,
    salePrice: 3999,
    category: 'watches',
    images: [
      { src: 'https://i.imgur.com/7Sj3S3r.png', alt: 'Rolex Submariner Bluesy', aiHint: 'rolex watch blue' },
      { src: 'https://picsum.photos/seed/rolex-bluesy-2/600/600', alt: 'Rolex Submariner Bluesy on a wrist', aiHint: 'watch wrist blue' },
    ],
    rating: 5.0,
  },
  {
    id: '2',
    slug: 'modern-digital-watch',
    name: 'Modern Digital Watch',
    description: 'Embrace the future with the Modern Digital Watch. Its sleek, minimalist aesthetic is designed for the contemporary individual. The high-contrast backlit display offers clarity at a glance, while the smooth, comfortable silicone strap ensures it feels as good as it looks. Packed with essential digital functions, this watch is a perfect fusion of form and technology for the modern age.',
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
    description: 'Radiate sophistication with the Luxury Gold-Plated Watch. This exquisite timepiece is a statement of opulence, featuring a lustrous gold-plated finish and a stunning mother-of-pearl dial that shimmers with iridescence. The polished bracelet is crafted for both comfort and style, making this watch a standout accessory for those who appreciate the finer things in life.',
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
    description: 'Engineered for adventure, the Titanium Sport Watch combines durability with an incredibly lightweight design. Crafted from aerospace-grade titanium, it is built to withstand the rigors of an active lifestyle. With superior water resistance and a comfortable, secure fit, this watch is the perfect companion for athletes, explorers, and anyone with a passion for performance.',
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
    description: 'Discover beauty in simplicity with the Minimalist Leather Watch. It features a clean, uncluttered dial that champions the "less is more" philosophy. Paired with a supple, genuine leather strap that ages gracefully, this watch is a testament to understated elegance. It\'s the ideal choice for the modern purist who values clean lines and timeless design.',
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
    description: 'Inspired by classic military timepieces, the Vintage Field Watch is built for reliability and ruggedness. It features a high-visibility dial with luminous hands for readability in low-light conditions and a durable canvas strap that is both comfortable and tough. This watch is a tribute to utilitarian design, perfect for the modern adventurer with an appreciation for history.',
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
    description: 'Capture the liberating spirit of the ocean with this fresh and invigorating fragrance. Ocean Breeze opens with a burst of crisp citrus and sea salt, mellowing into a heart of aquatic florals, and finishing with a warm, grounding base of sandalwood and amber. It’s a scent that evokes windswept shores and endless horizons, perfect for daily wear.',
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
    description: 'An intensely romantic and intoxicating scent, Midnight Jasmine is a tribute to the queen of the night. This concentrated perfume oil unfolds with the rich, heady aroma of jasmine in full bloom, enhanced by notes of tuberose and a hint of spice. Its roll-on application allows for an intimate and lasting fragrance experience.',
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
    description: 'A sophisticated and comforting unisex fragrance, this cologne blends the creamy, woody notes of sustainably sourced sandalwood with the sweet, gourmand warmth of Tahitian vanilla. Accents of cardamom and cashmere wood add layers of complexity, creating a scent that is both sensual and refined. Ideal for evening wear.',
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
    description: 'A modern interpretation of a timeless classic. Rose Petal Essence captures the delicate, dewy scent of a garden rose just after dawn. Made from pure Bulgarian rose otto, this light and romantic fragrance is clean, fresh, and never overpowering. It is the perfect scent for those who appreciate understated floral elegance.',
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
    description: 'A pocketful of sunshine. This bright and zesty solid perfume is a vibrant blend of lemon, sweet orange, and pink grapefruit. Made with natural waxes and oils, it melts into the skin to release a joyful and uplifting aroma. Its compact, travel-friendly tin makes it perfect for on-the-go applications, ensuring you carry a burst of freshness wherever you go.',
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
    description: 'Wrap yourself in the warm, inviting embrace of Spiced Amber. This cozy and alluring fragrance features a rich amber accord at its heart, beautifully complemented by aromatic notes of cinnamon, clove, and a touch of black pepper. It is the perfect scent for crisp autumn days and chilly winter evenings, offering a feeling of comfort and warmth.',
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
