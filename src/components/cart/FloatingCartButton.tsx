import { useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';

export default function FloatingCartButton() {
  const { cartCount, cartTotal, toggleCart, state } = useCart();
  const location = useLocation();
  const isHome   = location.pathname === '/';

  // On mobile: hidden (bottom nav handles it). On desktop: show when cart has items on home
  const isVisible = isHome && cartCount > 0 && !state.isOpen;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden sm:block animate-slide-up">
      <button
        onClick={toggleCart}
        className="btn-fb-primary py-3.5 px-5 rounded-2xl flex items-center gap-3 shadow-blue-glow"
        aria-label="Ver pedido"
      >
        <span className="relative">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center rounded-full bg-fb-yellow text-fb-text text-[10px] font-bold">
            {cartCount}
          </span>
        </span>
        <span className="font-semibold text-sm">Ver pedido · {formatCurrency(cartTotal)}</span>
      </button>
    </div>
  );
}
