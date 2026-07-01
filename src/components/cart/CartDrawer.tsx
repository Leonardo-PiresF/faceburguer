import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';
import CartItemRow from './CartItemRow';

export default function CartDrawer() {
  const { state, cartTotal, cartCount, closeCart, clearCart } = useCart();
  const navigate = useNavigate();
  const { items, isOpen } = state;

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleCheckout = () => { closeCart(); navigate('/checkout'); };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-40 animate-fade-in"
          style={{ background: 'rgba(0,0,0,0.65)' }}
          onClick={closeCart} aria-hidden="true" />
      )}

      {/* Drawer */}
      <aside
        role="dialog" aria-modal="true" aria-label="Meu pedido"
        className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[400px] flex flex-col bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-fb-blue px-4 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h2 className="font-bold text-lg">Meu Pedido</h2>
            {cartCount > 0 && (
              <span className="bg-fb-yellow text-fb-text text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount} {cartCount === 1 ? 'item' : 'itens'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button onClick={clearCart}
                className="text-white/70 hover:text-white text-xs font-medium px-2 py-1 rounded hover:bg-white/15 transition-all">
                Limpar
              </button>
            )}
            <button onClick={closeCart}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-all"
              aria-label="Fechar">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto bg-fb-bg">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16 px-6">
              {/* Empty state as Facebook "no posts" */}
              <div className="w-20 h-20 rounded-full bg-fb-border-light flex items-center justify-center">
                <svg className="w-10 h-10 text-fb-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-fb-text">Seu pedido está vazio</p>
                <p className="text-fb-gray text-sm mt-1">Adicione itens do cardápio para começar</p>
              </div>
              <button onClick={closeCart}
                className="btn-fb-primary px-6 py-2.5 rounded-full text-sm">
                Ver Cardápio
              </button>
            </div>
          ) : (
            <div className="p-4">
              <div className="fb-card px-4 divide-y-0">
                {items.map(item => (
                  <CartItemRow key={item.cartId} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-fb-border-light bg-white p-4 space-y-3">
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-fb-gray">
                <span>Subtotal</span>
                <span className="text-fb-text">{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-fb-gray">
                <span>Entrega</span>
                <span className="text-fb-green font-semibold">Grátis</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-fb-border-light">
                <span className="font-bold text-fb-text">Total</span>
                <span className="font-bold text-fb-blue text-xl">{formatCurrency(cartTotal)}</span>
              </div>
            </div>
            <button onClick={handleCheckout}
              className="btn-fb-primary w-full py-3.5 rounded-xl text-base flex items-center justify-center gap-2">
              Finalizar Pedido
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
