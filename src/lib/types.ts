export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  category: string;
  images: {
    src: string;
    alt: string;
    aiHint: string;
  }[];
  rating: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
