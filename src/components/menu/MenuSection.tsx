import { useState, useRef } from 'react';
import type { CategoryId, Product } from '../../types';
import { CATEGORIES, PRODUCTS } from '../../constants/menu';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('tradicionais');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const filtered = PRODUCTS.filter(p => p.category === activeCategory);

  const handleCategory = (id: CategoryId) => {
    setActiveCategory(id);
    // Scroll tab into view on mobile
    const el = document.getElementById(`tab-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section id="cardapio" className="pb-24 sm:pb-10 bg-fb-bg">
      <div className="max-w-6xl mx-auto px-0 sm:px-6">

        {/* Facebook "What's on your mind" style header */}
        <div className="px-4 sm:px-0 pt-8 pb-4">
          <div className="fb-card px-4 py-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-fb-blue flex items-center justify-center shrink-0">
              <span className="text-lg">😋</span>
            </div>
            <div className="flex-1">
              <p className="font-bebas text-2xl sm:text-3xl text-fb-text tracking-wide leading-none">
                CARDÁPIO COMPLETO
              </p>
              <p className="text-fb-gray text-xs">29 hambúrgueres · Combos · Batatas · Sucos</p>
            </div>
          </div>
        </div>

        <div className="sticky top-14 z-30 bg-fb-bg border-b border-fb-border-light shadow-sm">
          <div ref={tabsRef}
            className="flex gap-0 overflow-x-auto scrollbar-hide px-4 sm:px-0 py-0">
            {CATEGORIES.map(cat => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`tab-${cat.id}`}
                  onClick={() => handleCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-all duration-150 ${
                    isActive
                      ? 'border-fb-blue text-fb-blue'
                      : 'border-transparent text-fb-gray hover:text-fb-text hover:border-fb-border'
                  }`}
                  aria-pressed={isActive}
                >
                  <span className="text-base">{cat.emoji}</span>
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span className="sm:hidden">{cat.label.split(' ')[0]}</span>
                  <span className={`ml-0.5 text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-fb-blue text-white' : 'bg-fb-border-light text-fb-gray'
                  }`}>
                    {PRODUCTS.filter(p => p.category === cat.id).length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feed de produtos */}
        <div key={activeCategory} className="animate-fade-in">
          {/* Category intro card */}
          <div className="px-4 sm:px-0 pt-4 pb-2">
            <div className="fb-card px-4 py-3">
              <p className="text-fb-text text-sm">
                {activeCategory === 'tradicionais' && '🍔 Hambúrgueres tradicionais feitos com carne de hambúrguer, mussarela, presunto e o tempero da casa. Clássicos que nunca decepcionam!'}
                {activeCategory === 'gourmet' && '⭐ Hambúrgueres Gourmet com pão de batata selado e blend 150g. Sabores inspirados nas suas redes sociais favoritas!'}
                {activeCategory === 'combos' && '🎁 Combos especiais com hambúrguer, batata e refrigerante. Mais econômico e gostoso!'}
                {activeCategory === 'batatas' && '🍟 Batatas crocantes e quentinhas pra acompanhar qualquer pedido. Onion Rings e Batata Cheddar Bacon são os queridinhos!'}
                {activeCategory === 'bebidas' && '🥤 Sucos naturais especiais e tradicionais 400ml. Feitos na hora!'}
              </p>
            </div>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 sm:gap-4 px-0 sm:px-0 pt-2">
            {filtered.map(product => (
              <div key={product.id} className="sm:rounded-xl sm:overflow-hidden border-b border-fb-border-light sm:border-0">
                <ProductCard
                  product={product}
                  onSelect={setSelectedProduct}
                />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-fb-gray px-4">
              <span className="text-5xl block mb-3">🍔</span>
              <p className="font-medium">Nenhum item nesta categoria.</p>
            </div>
          )}
        </div>
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </section>
  );
}
