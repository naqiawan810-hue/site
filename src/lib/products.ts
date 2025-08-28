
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
    id: '15',
    slug: 'aviator-pilot-watch',
    name: 'Aviator Pilot Watch',
    description: 'Designed for the skies, the Aviator Pilot Watch features a large, easy-to-read dial with bold numerals and luminous hands for optimal visibility. The robust stainless steel case houses a precision quartz movement, and the riveted leather strap harks back to early aviation heritage. A true pilot\'s companion, it combines functionality with classic aeronautical style.',
    price: 299.99,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch13/600/600', alt: 'Aviator pilot watch', aiHint: 'pilot watch' },
    ],
    rating: 4.9,
  },
  {
    id: '16',
    slug: 'skeleton-automatic-watch',
    name: 'Skeleton Automatic Watch',
    description: 'A masterpiece of mechanical artistry, the Skeleton Automatic Watch showcases the intricate workings of its self-winding movement through a stunning exhibition dial. The complex interplay of gears and springs is a mesmerizing sight, housed within a polished case and protected by a sapphire crystal. This watch is for the true connoisseur who appreciates the art of watchmaking.',
    price: 650.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch14/600/600', alt: 'Skeleton automatic watch', aiHint: 'skeleton watch' },
    ],
    rating: 4.8,
  },
  {
    id: '17',
    slug: 'diver-pro-300m',
    name: 'Diver Pro 300M',
    description: 'Built to explore the depths, the Diver Pro 300M is a professional-grade diving watch with a water resistance of 300 meters. It features a helium escape valve, a unidirectional rotating bezel for tracking dive time, and a screw-down crown for maximum water protection. The bold, luminous markers ensure readability in the darkest underwater environments.',
    price: 499.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch15/600/600', alt: 'Diver Pro 300M watch', aiHint: 'diver watch' },
    ],
    rating: 4.9,
  },
  {
    id: '18',
    slug: 'elegant-dress-watch',
    name: 'Elegant Dress Watch',
    description: 'The epitome of formal sophistication, this Elegant Dress Watch features an ultra-slim case, a minimalist silver-sunray dial, and a sleek mesh bracelet. Its refined design exudes confidence and class, making it the perfect final touch for any black-tie affair or formal gathering. A timeless piece for the discerning gentleman.',
    price: 220.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch16/600/600', alt: 'Elegant dress watch', aiHint: 'dress watch' },
    ],
    rating: 4.7,
  },
  {
    id: '19',
    slug: 'racing-chronograph-red',
    name: 'Racing Chronograph Red',
    description: 'Inspired by the world of motorsport, this Racing Chronograph features a bold red-accented dial, a tachymeter scale for measuring speed, and perforated leather strap for comfort and breathability. It’s a high-octane timepiece that captures the thrill of the race, perfect for those with a passion for speed and precision.',
    price: 350.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch17/600/600', alt: 'Racing chronograph with red accents', aiHint: 'racing watch' },
    ],
    rating: 4.8,
  },
  {
    id: '20',
    slug: 'smart-watch-pro',
    name: 'Smart Watch Pro',
    description: 'Stay connected and track your fitness with the Smart Watch Pro. Featuring a vibrant AMOLED display, heart rate monitoring, GPS, and seamless smartphone integration, it’s the ultimate wearable tech. Customize your watch face and receive notifications right on your wrist. It’s technology and style, perfectly blended.',
    price: 275.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch18/600/600', alt: 'Smart Watch Pro displaying apps', aiHint: 'smartwatch' },
    ],
    rating: 4.6,
  },
  {
    id: '21',
    slug: 'bamboo-case-watch',
    name: 'Bamboo Case Watch',
    description: 'Embrace natural elegance with this unique watch featuring a case and dial crafted from sustainable bamboo. Each watch has a unique wood grain, making it a one-of-a-kind piece. Lightweight and eco-friendly, it’s a stylish statement of your commitment to sustainability.',
    price: 95.00,
    category: 'watches',
    images: [
      { src: 'https://picsum.photos/seed/watch19/600/600', alt: 'Eco-friendly bamboo case watch', aiHint: 'bamboo watch' },
    ],
    rating: 4.5,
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
  {
    id: '22',
    slug: 'oud-wood-intense',
    name: 'Oud Wood Intense',
    description: 'A rich and powerful fragrance, Oud Wood Intense is a deep, smoky blend of rare oud wood, exotic spices, and sensual amber. This is a scent for the bold and confident, leaving a memorable and commanding impression. Perfect for special occasions where you want to stand out.',
    price: 150.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume8/600/600', alt: 'Bottle of Oud Wood Intense', aiHint: 'oud perfume' },
    ],
    rating: 4.9,
  },
  {
    id: '23',
    slug: 'green-tea-and-fig-mist',
    name: 'Green Tea & Fig Mist',
    description: 'A light and refreshing body mist, this fragrance combines the crisp, clean notes of green tea with the sweet, earthy scent of ripe fig. It’s a revitalizing spray that’s perfect for a quick pick-me-up throughout the day, leaving a subtle and calming aroma on your skin.',
    price: 35.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume9/600/600', alt: 'Green Tea & Fig Mist bottle', aiHint: 'body mist' },
    ],
    rating: 4.6,
  },
  {
    id: '24',
    slug: 'leather-and-tobacco-parfum',
    name: 'Leather & Tobacco Parfum',
    description: 'A rugged and masculine scent, this parfum combines the classic aromas of worn leather and sweet pipe tobacco. Notes of vanilla and spice add a touch of warmth and complexity. It’s a timeless fragrance that evokes a sense of nostalgia and sophistication.',
    price: 125.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume10/600/600', alt: 'Leather & Tobacco parfum bottle', aiHint: 'masculine perfume' },
    ],
    rating: 4.8,
  },
  {
    id: '25',
    slug: 'coconut-and-hibiscus-body-spray',
    name: 'Coconut & Hibiscus Body Spray',
    description: 'Escape to a tropical paradise with this delightful body spray. The creamy scent of coconut is blended with the exotic floral notes of hibiscus for a fragrance that is both sweet and refreshing. A perfect holiday scent to remind you of sun-drenched beaches.',
    price: 45.00,
    category: 'perfume',
    images: [
      { src: 'https://picsum.photos/seed/perfume11/600/600', alt: 'Coconut & Hibiscus body spray', aiHint: 'tropical spray' },
    ],
    rating: 4.7,
  }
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
