export interface Product {
  id: string;
  name: string;
  price: number;
  discount?: number; // Discount percentage (0-100)
  images: string[]; // Array of 3 image URLs
  image?: string; // Deprecated: keeping for backward compatibility
  description: string;
  category: string; // Comma-separated categories
  burnTime: string;
  weight: number; // Weight in grams
  scent: string;
  color: string; // Product color
}

export interface CartItem extends Product {
  quantity: number;
}