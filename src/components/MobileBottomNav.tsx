import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function MobileBottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, toggleCart } = useCart();
  const path = location.pathname;

  const goMenu = () => {
    if (path !== '/') { navigate('/'); setTimeout(() => document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' }), 120); }
    else document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const goHome = () => {
    if (path !== '/') navigate('/');
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabs = [
    {
      label: 'Início',
      active: path === '/',
      onClick: goHome,
      icon: (active: boolean) => (
        <svg className="w-6 h-6" fill={active ? '#1877F2' : 'none'} stroke={active ? '#1877F2' : '#65676B'} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 0 : 2}
            d={active
              ? 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
              : 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'}
          />
        </svg>
      ),
    },
    {
      label: 'Cardápio',
      active: false,
      onClick: goMenu,
      icon: (_: boolean) => (
        <svg className="w-6 h-6" fill="none" stroke="#65676B" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
    {
      label: 'Pedido',
      active: false,
      onClick: toggleCart,
      badge: cartCount,
      icon: (_: boolean) => (
        <svg className="w-6 h-6" fill="none" stroke="#65676B" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      label: 'Finalizar',
      active: path === '/checkout',
      onClick: () => navigate('/checkout'),
      icon: (active: boolean) => (
        <svg className="w-6 h-6" fill="none" stroke={active ? '#1877F2' : '#65676B'} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-fb-border-light safe-bottom"
         style={{ boxShadow: '0 -1px 3px rgba(0,0,0,.12)' }}>
      <div className="grid grid-cols-4 h-14">
        {tabs.map(tab => (
          <button key={tab.label} onClick={tab.onClick}
            className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors duration-150"
            style={{ color: tab.active ? '#1877F2' : '#65676B' }}>
            <span className="relative">
              {tab.icon(tab.active)}
              {tab.badge && tab.badge > 0 && (
                <span key={tab.badge}
                  className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-0.5 flex items-center justify-center rounded-full bg-fb-yellow text-fb-text text-[10px] font-bold animate-badge-pop">
                  {tab.badge > 9 ? '9+' : tab.badge}
                </span>
              )}
            </span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
