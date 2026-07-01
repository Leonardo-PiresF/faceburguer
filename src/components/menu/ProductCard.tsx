import { useState } from 'react';
import type { Product } from '../../types';
import { formatCurrency } from '../../utils/format';

interface Props {
  product: Product;
  onSelect: (product: Product) => void;
}

const BADGE_LABELS: Record<string, string> = {
  bestseller: '🔥 Mais Pedido',
  new:        '✨ Novo',
  promo:      '🏷 Promo',
};

export default function ProductCard({ product, onSelect }: Props) {
  const [liked, setLiked]   = useState(false);
  const [likes, setLikes]   = useState(() => Math.floor(Math.random() * 40) + 8);
  const [shared, setShared] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(v => !v);
    setLikes(n => liked ? n - 1 : n + 1);
  };

  return (
    <article className="fb-card overflow-hidden">
      {/* Post header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-fb-blue flex items-center justify-center shrink-0">
            <span className="text-base">😋</span>
          </div>
          <div>
            <p className="font-semibold text-fb-text text-sm leading-tight">Faceburguer</p>
            <p className="text-fb-gray text-[11px]">Paulo Afonso · 🌐</p>
          </div>
        </div>
        {product.badge && (
          <span className={`fb-tag text-white text-[10px] ${
            product.badge === 'bestseller' ? 'bg-fb-blue' :
            product.badge === 'new'        ? 'bg-fb-green' : 'bg-orange-500'
          }`}>
            {BADGE_LABELS[product.badge]}
          </span>
        )}
      </div>

      {/* Food photo */}
      <button onClick={() => onSelect(product)} className="block w-full focus:outline-none group" aria-label={`Ver detalhes de ${product.name}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-fb-bg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
            loading="lazy"
          />
          {/* Price badge */}
          <div className="absolute bottom-3 right-3 bg-fb-blue text-white font-bold text-sm px-3 py-1.5 rounded-full shadow-lg">
            {formatCurrency(product.price)}
          </div>
        </div>
      </button>

      {/* Post text */}
      <div className="px-4 py-3">
        <button onClick={() => onSelect(product)} className="block text-left w-full group">
          <p className="font-bold text-fb-text text-sm group-hover:text-fb-blue transition-colors leading-snug">
            {product.name}
          </p>
          <p className="text-fb-gray text-xs leading-relaxed mt-1 line-clamp-2">
            {product.description}
          </p>
        </button>

        {/* Reaction count */}
        {likes > 0 && (
          <div className="flex items-center gap-1 mt-2 pb-2 border-b border-fb-border-light">
            <span className="text-xs">👍</span>
            <span className="text-fb-gray text-xs">{likes} curtidas</span>
          </div>
        )}
      </div>

      {/* Post actions */}
      <div className="flex items-center px-2 py-1 border-t border-fb-border-light">
        <button
          onClick={handleLike}
          className={`post-action-btn ${liked ? 'text-fb-blue' : ''}`}
          aria-label="Curtir"
        >
          {liked ? (
            <svg className="w-5 h-5 fill-fb-blue animate-like-pop" viewBox="0 0 24 24">
              <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
            </svg>
          )}
          <span className={liked ? 'text-fb-blue font-semibold' : ''}>Curtir</span>
        </button>

        <button
          onClick={() => setShared(v => !v)}
          className={`post-action-btn ${shared ? 'text-fb-green' : ''}`}
          aria-label="Comentar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span>Comentar</span>
        </button>

        <button
          onClick={() => onSelect(product)}
          className="post-action-btn text-fb-blue font-bold hover:bg-fb-blue-light"
          aria-label="Pedir"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Pedir</span>
        </button>
      </div>
    </article>
  );
}
