export interface Extra {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: CategoryId;
  extras?: Extra[];
  badge?: 'bestseller' | 'new' | 'promo';
}

export type CategoryId = 'tradicionais' | 'gourmet' | 'combos' | 'batatas' | 'bebidas';

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
}

export interface CartItem {
  cartId: string;
  product: Product;
  quantity: number;
  selectedExtras: Extra[];
  observation: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

export type CartAction =
  | { type: 'ADD_ITEM';        payload: CartItem }
  | { type: 'REMOVE_ITEM';     payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { cartId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'LOAD_CART';       payload: CartItem[] };

export interface CustomerData {
  name: string;
  phone: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  reference: string;
}

export type DeliveryType  = 'pickup' | 'delivery';
export type PaymentMethod = 'pix' | 'cash' | 'card';

export interface OrderData {
  customer: CustomerData;
  deliveryType: DeliveryType;
  paymentMethod: PaymentMethod;
  changeFor: string;
  items: CartItem[];
  total: number;
}
