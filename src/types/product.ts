export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  burnTime: string;
  weight: string;
  scent: string;
}

export interface CartItem extends Product {
  quantity: number;
}