import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { SETTINGS } from '../constants/settings';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, toggleCart } = useCart();
  const navigate  = useNavigate();
  const location  = useLocation();
  const isHome    = location.pathname === '/';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const goMenu = () => {
    if (!isHome) { navigate('/'); setTimeout(() => document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' }), 100); }
    else document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-200 bg-fb-blue ${scrolled ? 'shadow-fb-nav' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">

        {/* Logo */}
        <button
          onClick={() => isHome ? window.scrollTo({ top: 0, behavior: 'smooth' }) : navigate('/')}
          className="flex items-center gap-2 shrink-0"
          aria-label="Faceburguer | Início"
        >
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
            <span className="text-lg leading-none">😋</span>
          </div>
          <span className="font-bebas text-2xl tracking-widest text-white hidden sm:block">
            FACEBURGUER
          </span>
          <span className="font-bebas text-xl tracking-wider text-white sm:hidden">
            FACEBURGUER
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { label: 'Cardápio', onClick: goMenu },
            { label: 'WhatsApp', href: `https://wa.me/${SETTINGS.whatsappNumber}` },
            { label: 'Instagram', href: SETTINGS.instagramUrl },
          ].map(item =>
            item.href ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 text-sm font-medium transition-all duration-150">
                {item.label}
              </a>
            ) : (
              <button key={item.label} onClick={item.onClick}
                className="px-4 py-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 text-sm font-medium transition-all duration-150">
                {item.label}
              </button>
            )
          )}
        </nav>

        {/* Cart button */}
        <button
          onClick={toggleCart}
          aria-label={`Carrinho - ${cartCount} itens`}
          className="relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 transition-all duration-150 text-white"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="hidden sm:block text-sm font-semibold">Pedido</span>
          {cartCount > 0 && (
            <span key={cartCount}
              className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-fb-yellow text-fb-text text-[11px] font-bold animate-badge-pop shadow-sm">
              {cartCount > 9 ? '9+' : cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
