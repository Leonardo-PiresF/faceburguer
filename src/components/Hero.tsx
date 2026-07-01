export default function Hero() {
  const goMenu = () => document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative overflow-hidden bg-fb-blue pt-14">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(13,101,224,0.6) 0%, transparent 60%)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 flex flex-col lg:flex-row items-center gap-10">

        {/* Text side */}
        <div className="flex-1 text-center lg:text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-5 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-fb-yellow animate-pulse" />
            Paulo Afonso - BA · {' '}
            <span className="text-fb-yellow">@faceburguerpa</span>
          </div>

          <h1 className="font-bebas leading-none text-white mb-4 animate-slide-up"
              style={{ fontSize: 'clamp(3rem, 9vw, 6.5rem)' }}>
            <span className="block">O MELHOR</span>
            <span className="block" style={{ color: '#FFD60A' }}>HAMBÚRGUER</span>
            <span className="block">DE PA!</span>
          </h1>

          <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-8 max-w-md mx-auto lg:mx-0 animate-slide-up font-light"
             style={{ animationDelay: '80ms' }}>
            Hambúrguer artesanal com ingredientes selecionados. Mais de <strong className="text-white">29 sabores</strong> para você escolher, do tradicional ao gourmet.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-slide-up"
               style={{ animationDelay: '140ms' }}>
            <button onClick={goMenu}
              className="px-7 py-4 rounded-full bg-fb-yellow text-fb-text font-bold text-base shadow-lg hover:bg-fb-yellow-dark transition-all duration-150 active:scale-95">
              🍔 Ver Cardápio
            </button>
            <a href="https://wa.me/75988111183" target="_blank" rel="noopener noreferrer"
              className="px-7 py-4 rounded-full bg-white/15 border border-white/30 text-white font-semibold text-base hover:bg-white/25 transition-all duration-150">
              💬 Pedir pelo WhatsApp
            </a>
          </div>

          
        </div>

        {/* Image / Logo side */}
        <div className="flex-shrink-0 flex flex-col items-center gap-4 animate-fade-in lg:block hidden">
          <div className="w-64 h-64 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=512&h=512&fit=crop&q=85&auto=format"
              alt="Hambúrguer Faceburguer"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Logo circle */}
          <div className="w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-fb-yellow">
            <span className="text-4xl">😋</span>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="relative h-8 overflow-hidden">
        <svg viewBox="0 0 1200 40" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path d="M0,40 L0,20 Q300,0 600,20 T1200,20 L1200,40 Z" fill="#F0F2F5" />
        </svg>
      </div>
    </section>
  );
}
