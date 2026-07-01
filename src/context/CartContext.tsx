import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import type { CartAction, CartItem, CartState } from '../types';

// ─── Reducer ─────────────────────────────────────────────────────────
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'LOAD_CART':
      return { ...state, items: action.payload };

    case 'ADD_ITEM':
      return { ...state, items: [...state.items, action.payload] };

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.cartId !== action.payload) };

    case 'UPDATE_QUANTITY': {
      const { cartId, quantity } = action.payload;
      if (quantity <= 0) return { ...state, items: state.items.filter(i => i.cartId !== cartId) };
      return {
        ...state,
        items: state.items.map(i =>
          i.cartId === cartId ? { ...i, quantity } : i
        ),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'OPEN_CART':
      return { ...state, isOpen: true };

    case 'CLOSE_CART':
      return { ...state, isOpen: false };

    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────
interface CartContextValue {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  cartCount: number;
  cartTotal: number;
  addItem: (item: CartItem) => void;
  removeItem: (cartId: string) => void;
  updateQuantity: (cartId: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'faceburguer:cart';

// ─── Provider ────────────────────────────────────────────────────────
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        dispatch({ type: 'LOAD_CART', payload: parsed });
      }
    } catch {/* ignore */ }
  }, []);

  // Persist cart to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {/* ignore */ }
  }, [state.items]);

  const getItemTotal = (item: CartItem) => {
    const extrasSum = item.selectedExtras.reduce((s, e) => s + e.price, 0);
    return (item.product.price + extrasSum) * item.quantity;
  };

  const cartCount = state.items.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = state.items.reduce((s, i) => s + getItemTotal(i), 0);

  const addItem     = useCallback((item: CartItem)              => dispatch({ type: 'ADD_ITEM',        payload: item }),         []);
  const removeItem  = useCallback((cartId: string)              => dispatch({ type: 'REMOVE_ITEM',     payload: cartId }),       []);
  const updateQuantity = useCallback((cartId: string, qty: number) => dispatch({ type: 'UPDATE_QUANTITY', payload: { cartId, quantity: qty } }), []);
  const clearCart   = useCallback(()                            => dispatch({ type: 'CLEAR_CART' }),                             []);
  const openCart    = useCallback(()                            => dispatch({ type: 'OPEN_CART' }),                              []);
  const closeCart   = useCallback(()                            => dispatch({ type: 'CLOSE_CART' }),                             []);
  const toggleCart  = useCallback(()                            => dispatch({ type: 'TOGGLE_CART' }),                            []);

  const value = useMemo<CartContextValue>(() => ({
    state, dispatch,
    cartCount, cartTotal,
    addItem, removeItem, updateQuantity, clearCart,
    openCart, closeCart, toggleCart,
  }), [state, cartCount, cartTotal, addItem, removeItem, updateQuantity, clearCart, openCart, closeCart, toggleCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────────────────
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}

// Helper: unit price including extras
export function getCartItemUnitPrice(item: CartItem): number {
  return item.product.price + item.selectedExtras.reduce((s, e) => s + e.price, 0);
}

export function getCartItemTotal(item: CartItem): number {
  return getCartItemUnitPrice(item) * item.quantity;
}
