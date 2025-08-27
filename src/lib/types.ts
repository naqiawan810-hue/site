export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: {
    src: string;
    alt: string;
    aiHint: string;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
