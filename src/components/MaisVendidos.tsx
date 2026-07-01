import { useState } from 'react';
import { BESTSELLERS } from '../constants/menu';
import { formatCurrency } from '../utils/format';
import type { Product } from '../types';
import ProductModal from './menu/ProductModal';

export default function MaisVendidos() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section id="mais-vendidos" className="py-6 bg-fb-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Facebook group post style header */}
        <div className="fb-card px-5 py-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-fb-blue flex items-center justify-center">
              <span className="text-lg">🔥</span>
            </div>
            <div>
              <p className="font-bold text-fb-text text-sm">Faceburguer · Os mais pedidos</p>
              <p className="text-fb-gray text-xs">Destaque da semana</p>
            </div>
          </div>
          <p className="text-fb-text text-sm font-medium">
            O que Paulo Afonso mais ama pedir 🍔👇
          </p>
        </div>

        {/* Cards horizontal scroll on mobile, grid on desktop */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 overflow-x-auto sm:overflow-visible scrollbar-hide pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {BESTSELLERS.map(product => (
            <button
              key={product.id}
              onClick={() => setSelected(product)}
              className="fb-card overflow-hidden text-left flex-shrink-0 w-64 sm:w-auto hover:shadow-fb-card-hover transition-shadow duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-fb-blue"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-400"
                  loading="lazy"
                />
                {product.badge && (
                  <span className="absolute top-2 left-2 bg-fb-blue text-white text-[10px] font-bold px-2 py-1 rounded-full">
                    🔥 Mais Pedido
                  </span>
                )}
                <div className="absolute bottom-2 right-2 bg-fb-blue text-white font-bold text-sm px-2.5 py-1 rounded-full shadow">
                  {formatCurrency(product.price)}
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="font-bold text-fb-text text-sm leading-snug mb-1">{product.name}</p>
                <p className="text-fb-gray text-xs line-clamp-2 leading-relaxed">{product.description}</p>
                <div className="mt-3 pt-2 border-t border-fb-border-light">
                  <span className="text-fb-blue text-xs font-semibold flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                    Adicionar ao pedido
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* See full menu CTA */}
        <div className="mt-4 fb-card px-5 py-3 flex items-center justify-between">
          <p className="text-fb-gray text-sm">Ver o cardápio completo com todos os 29 sabores</p>
          <button
            onClick={() => document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-fb-primary px-4 py-2 rounded-lg text-sm shrink-0 ml-3"
          >
            Ver tudo
          </button>
        </div>
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
