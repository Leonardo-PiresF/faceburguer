import type { CartItem } from '../../types';
import { formatCurrency } from '../../utils/format';
import { getCartItemTotal } from '../../context/CartContext';
import { useCart } from '../../context/CartContext';

interface Props { item: CartItem; }

export default function CartItemRow({ item }: Props) {
  const { removeItem, updateQuantity } = useCart();

  return (
    <div className="flex gap-3 py-3 border-b border-fb-border-light last:border-0">
      {/* Thumbnail */}
      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-fb-bg">
        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-1">
          <p className="font-semibold text-fb-text text-sm leading-snug">{item.product.name}</p>
          <button onClick={() => removeItem(item.cartId)}
            className="text-fb-muted hover:text-red-500 transition-colors shrink-0 mt-0.5 p-0.5"
            aria-label={`Remover ${item.product.name}`}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {item.selectedExtras.length > 0 && (
          <div className="mt-0.5 space-y-0.5">
            {item.selectedExtras.map(e => (
              <span key={e.id} className="block text-fb-gray text-[11px]">
                + {e.name} <span className="text-fb-blue">+{formatCurrency(e.price)}</span>
              </span>
            ))}
          </div>
        )}
        {item.observation && (
          <p className="text-fb-muted text-[11px] mt-0.5 italic">📝 {item.observation}</p>
        )}

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2.5">
            <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
              className="w-6 h-6 rounded-full border border-fb-border flex items-center justify-center text-fb-gray hover:border-fb-blue hover:text-fb-blue transition-all"
              aria-label="Diminuir">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
              </svg>
            </button>
            <span className="font-bold text-fb-text text-sm w-4 text-center">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
              className="w-6 h-6 rounded-full border border-fb-border flex items-center justify-center text-fb-gray hover:border-fb-blue hover:text-fb-blue transition-all"
              aria-label="Aumentar">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
          <span className="font-bold text-fb-blue text-sm">{formatCurrency(getCartItemTotal(item))}</span>
        </div>
      </div>
    </div>
  );
}
