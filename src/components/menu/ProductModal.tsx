import { useState, useEffect, useCallback } from 'react';
import type { Extra, Product } from '../../types';
import { formatCurrency } from '../../utils/format';
import { useCart } from '../../context/CartContext';

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const { addItem, openCart, cartCount } = useCart();

  const [quantity, setQuantity]             = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<Extra[]>([]);
  const [observation, setObservation]       = useState('');
  const [added, setAdded]                   = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const toggleExtra = useCallback((extra: Extra) => {
    setSelectedExtras(prev =>
      prev.some(e => e.id === extra.id)
        ? prev.filter(e => e.id !== extra.id)
        : [...prev, extra]
    );
  }, []);

  const unitPrice  = product.price + selectedExtras.reduce((s, e) => s + e.price, 0);
  const totalPrice = unitPrice * quantity;

  const doAdd = () => {
    addItem({
      cartId: `${product.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      product, quantity, selectedExtras, observation,
    });
    setAdded(true);
  };

  const handleContinue = () => { onClose(); };
  const handleViewCart = () => { onClose(); openCart(); };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.7)' }}
      onClick={e => { if (e.target === e.currentTarget && !added) onClose(); }}
      role="dialog" aria-modal="true"
    >
      <div className="relative w-full sm:max-w-lg max-h-[95vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden animate-scale-in shadow-2xl">

        {/* Close */}
        {!added && (
          <button onClick={onClose}
            className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-fb-bg text-fb-gray hover:text-fb-text transition-all"
            aria-label="Fechar">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Product image */}
        <div className="relative h-48 sm:h-56 shrink-0 overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          {product.badge && (
            <span className={`absolute top-3 left-3 fb-tag text-white text-[10px] ${
              product.badge === 'bestseller' ? 'bg-fb-blue' :
              product.badge === 'new'        ? 'bg-fb-green' : 'bg-orange-500'
            }`}>
              {product.badge === 'bestseller' ? '🔥 Mais Pedido' : product.badge === 'new' ? '✨ Novo' : '🏷 Promo'}
            </span>
          )}
          <div className="absolute bottom-3 left-4">
            <p className="text-white font-bold text-lg drop-shadow-md leading-tight">{product.name}</p>
            <p className="text-fb-yellow font-bold text-base drop-shadow-md">{formatCurrency(product.price)}</p>
          </div>
        </div>

        {/* Success state */}
        {added ? (
          <div className="flex-1 flex flex-col p-6">
            <div className="flex flex-col items-center justify-center flex-1 gap-4 py-4">
              <div className="w-16 h-16 rounded-full bg-fb-green/10 border-2 border-fb-green flex items-center justify-center">
                <svg className="w-8 h-8 text-fb-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-center">
                <p className="font-bold text-fb-text text-lg">Adicionado ao pedido!</p>
                <p className="text-fb-gray text-sm mt-1">{product.name} foi adicionado com sucesso.</p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-fb-border-light">
              <button onClick={handleContinue}
                className="w-full py-3.5 rounded-xl btn-fb-ghost text-fb-text text-sm font-semibold flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Continuar pedindo
              </button>
              <button onClick={handleViewCart}
                className="w-full py-3.5 rounded-xl btn-fb-primary text-base flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Ver meu pedido · {cartCount + quantity} {cartCount + quantity === 1 ? 'item' : 'itens'}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Scrollable content */}
            <div className="overflow-y-auto flex-1">
              <div className="p-5 space-y-5">
                {/* Description */}
                <p className="text-fb-gray text-sm leading-relaxed">{product.description}</p>

                {/* Extras */}
                {product.extras && product.extras.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-fb-text text-sm mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-fb-blue-light text-fb-blue text-xs flex items-center justify-center font-bold">+</span>
                      Adicionais
                      <span className="text-fb-muted font-normal text-xs">(opcionais)</span>
                    </h3>
                    <div className="grid grid-cols-1 gap-1.5">
                      {product.extras.map(extra => {
                        const isChecked = selectedExtras.some(e => e.id === extra.id);
                        return (
                          <label key={extra.id}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg border cursor-pointer transition-all duration-150 ${
                              isChecked ? 'border-fb-blue bg-fb-blue-light' : 'border-fb-border-light bg-fb-bg hover:border-fb-border'
                            }`}>
                            <div className="flex items-center gap-2.5">
                              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${
                                isChecked ? 'bg-fb-blue border-fb-blue' : 'border-fb-border'
                              }`}>
                                {isChecked && (
                                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                              <span className={`text-sm ${isChecked ? 'text-fb-text font-medium' : 'text-fb-gray'}`}>
                                {extra.name}
                              </span>
                            </div>
                            <span className="text-fb-blue font-semibold text-sm ml-2 shrink-0">
                              +{formatCurrency(extra.price)}
                            </span>
                            <input type="checkbox" className="sr-only" checked={isChecked} onChange={() => toggleExtra(extra)} />
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Observation */}
                <div>
                  <label className="block font-semibold text-fb-text text-sm mb-2">
                    Observação
                    <span className="text-fb-muted font-normal ml-1 text-xs">(opcional)</span>
                  </label>
                  <textarea
                    value={observation}
                    onChange={e => setObservation(e.target.value)}
                    placeholder="Ex.: sem cebola, ponto da carne..."
                    rows={2}
                    className="fb-input resize-none"
                    maxLength={200}
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="shrink-0 p-4 border-t border-fb-border-light bg-white space-y-3">
              {/* Quantity */}
              <div className="flex items-center justify-between">
                <span className="text-fb-text text-sm font-medium">Quantidade</span>
                <div className="flex items-center gap-4">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full border border-fb-border flex items-center justify-center text-fb-gray hover:border-fb-blue hover:text-fb-blue disabled:opacity-30 transition-all"
                    aria-label="Diminuir">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="font-bold text-fb-text text-lg w-5 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(20, q + 1))}
                    className="w-8 h-8 rounded-full border border-fb-border flex items-center justify-center text-fb-gray hover:border-fb-blue hover:text-fb-blue transition-all"
                    aria-label="Aumentar">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
              {/* Add button */}
              <button onClick={doAdd}
                className="btn-fb-primary w-full py-4 rounded-xl text-base flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Adicionar ao pedido · {formatCurrency(totalPrice)}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
