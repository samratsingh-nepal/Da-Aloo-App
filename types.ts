
export interface Variant {
  name: string;
  price: number;
}

export interface Extra {
  name: string;
  price: number;
  type?: 'radio' | 'checkbox';
  group?: string;
}

export interface MenuItem {
  name: string;
  price: number | string;
  details?: string;
  variants?: Variant[];
  extras?: Extra[];
  category: string;
  image?: string;
}

export interface CartItem {
  id: string;
  name: string;
  basePrice: number;
  variant?: Variant;
  extras: Extra[];
  quantity: number;
  totalPrice: number;
}

export enum Page {
  Menu = 'menu',
  Offers = 'offers',
  About = 'about',
  Location = 'location',
  Cart = 'cart'
}
