const ITEMS = [
  { icon: '🍔', title: 'Ingredientes Frescos',   desc: 'Carne e ingredientes selecionados preparados diariamente para garantir sabor incomparável.' },
  { icon: '⚡', title: 'Entrega Rápida',         desc: 'Delivery ágil em Paulo Afonso. Seu hambúrguer quentinho chega na sua porta.' },
  { icon: '⭐', title: '29 Sabores',              desc: 'Do X-Perfil ao Meta Gourmet, tem pra todos os gostos. Escolha o seu favorito.' },
  { icon: '💬', title: 'Pedido Fácil',            desc: 'Peça pelo site ou direto no WhatsApp. Rápido, simples e sem complicação.' },
];

export default function Diferenciais() {
  return (
    <section className="py-10 bg-fb-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Facebook-style "what's new" header */}
        <div className="fb-card px-5 py-4 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-fb-blue flex items-center justify-center">
              <span className="text-white text-lg">😋</span>
            </div>
            <div>
              <p className="font-semibold text-fb-text text-sm">Faceburguer</p>
              <p className="text-fb-gray text-xs">Paulo Afonso, BA · 📍</p>
            </div>
          </div>
          <p className="text-fb-text text-base font-medium mb-1">Por que somos os melhores de Paulo Afonso? 👇</p>
          <p className="text-fb-gray text-sm">Veja o que faz a Faceburguer ser diferente de todos os outros.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {ITEMS.map((item, i) => (
            <div key={item.title}
              className="fb-card-hover p-4 sm:p-5 cursor-default"
              style={{ animationDelay: `${i * 50}ms` }}>
              <span className="text-3xl block mb-3">{item.icon}</span>
              <h3 className="font-semibold text-fb-text text-sm mb-1">{item.title}</h3>
              <p className="text-fb-gray text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
