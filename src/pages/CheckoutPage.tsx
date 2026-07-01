import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency, phoneMask } from '../utils/format';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import type { CustomerData, DeliveryType, PaymentMethod, OrderData } from '../types';

const CUSTOMER_KEY = 'faceburguer:customer';

const EMPTY: CustomerData = {
  name: '', phone: '', street: '', number: '',
  complement: '', neighborhood: '', city: 'Paulo Afonso - BA', reference: '',
};

function loadCustomer(): CustomerData | null {
  try { const r = localStorage.getItem(CUSTOMER_KEY); return r ? JSON.parse(r) as CustomerData : null; }
  catch { return null; }
}
function saveCustomer(d: CustomerData)  { try { localStorage.setItem(CUSTOMER_KEY, JSON.stringify(d)); } catch {} }
function clearCustomer()                { try { localStorage.removeItem(CUSTOMER_KEY); } catch {} }

// ─── Field wrapper ────────────────────────────────────────────────────
function Field({ label, required, error, children }: {
  label: string; required?: boolean; error?: string; children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-fb-text text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}

const inp = (err?: string) =>
  `fb-input ${err ? 'border-red-400 ring-1 ring-red-400 focus:ring-red-400' : ''}`;

// ─── Page ─────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const { state: { items }, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [rememberData, setRememberData]   = useState(false);
  const [customer, setCustomer]           = useState<CustomerData>(EMPTY);
  const [deliveryType, setDeliveryType]   = useState<DeliveryType>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [changeFor, setChangeFor]         = useState('');
  const [errors, setErrors]               = useState<Partial<Record<keyof CustomerData | 'changeFor', string>>>({});
  const [submitting, setSubmitting]       = useState(false);

  useEffect(() => {
    const saved = loadCustomer();
    if (saved) { setCustomer(saved); setRememberData(true); }
  }, []);

  useEffect(() => { if (items.length === 0) navigate('/'); }, [items, navigate]);

  const set = (f: keyof CustomerData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = f === 'phone' ? phoneMask(e.target.value) : e.target.value;
    setCustomer(prev => ({ ...prev, [f]: v }));
    if (errors[f]) setErrors(p => ({ ...p, [f]: undefined }));
  };

  const validate = (): boolean => {
    const errs: typeof errors = {};
    if (!customer.name.trim()) errs.name = 'Informe seu nome';
    if (customer.phone.replace(/\D/g, '').length < 10) errs.phone = 'Telefone inválido';
    if (deliveryType === 'delivery') {
      if (!customer.street.trim()) errs.street = 'Informe a rua';
      if (!customer.number.trim()) errs.number = 'Informe o número';
      if (!customer.neighborhood.trim()) errs.neighborhood = 'Informe o bairro';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate() || submitting) return;
    setSubmitting(true);
    rememberData ? saveCustomer(customer) : clearCustomer();

    const order: OrderData = { customer, deliveryType, paymentMethod, changeFor, items, total: cartTotal };

    if (paymentMethod === 'pix') {
      navigate('/pix', { state: { orderData: order } });
    } else {
      window.open(buildWhatsAppUrl(order), '_blank');
      clearCart();
      navigate('/');
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-fb-bg pt-14 pb-24 sm:pb-10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-4">

        {/* Back */}
        <button onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-fb-blue text-sm font-semibold hover:underline">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar ao cardápio
        </button>

        {/* Page title */}
        <div className="fb-card px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-fb-blue flex items-center justify-center">
              <span className="text-lg">📋</span>
            </div>
            <div>
              <h1 className="font-bold text-fb-text text-lg leading-tight">Finalizar Pedido</h1>
              <p className="text-fb-gray text-xs">Faceburguer · Paulo Afonso, BA</p>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="fb-card px-5 py-4">
          <h2 className="font-bold text-fb-text text-sm mb-3 flex items-center gap-2">
            🛒 Resumo do pedido
            <span className="text-fb-gray font-normal">({items.length} {items.length === 1 ? 'item' : 'itens'})</span>
          </h2>
          <div className="space-y-2 max-h-36 overflow-y-auto">
            {items.map(item => (
              <div key={item.cartId} className="flex justify-between text-sm">
                <span className="text-fb-gray flex-1 pr-2 leading-tight">
                  {item.quantity}× {item.product.name}
                  {item.selectedExtras.length > 0 && (
                    <span className="text-fb-muted text-xs"> (+{item.selectedExtras.map(e => e.name).join(', ')})</span>
                  )}
                </span>
                <span className="text-fb-blue font-semibold shrink-0">
                  {formatCurrency((item.product.price + item.selectedExtras.reduce((s,e)=>s+e.price,0)) * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center border-t border-fb-border-light pt-3 mt-3">
            <span className="font-bold text-fb-text">Total</span>
            <span className="font-bold text-fb-blue text-xl">{formatCurrency(cartTotal)}</span>
          </div>
        </div>

        {/* Personal data */}
        <div className="fb-card px-5 py-4 space-y-4">
          <h2 className="font-bold text-fb-text text-sm flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-fb-blue text-white text-xs flex items-center justify-center font-bold">1</span>
            Seus Dados
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Nome completo" required error={errors.name}>
              <input type="text" placeholder="João Silva" value={customer.name} onChange={set('name')} className={inp(errors.name)} autoComplete="name" />
            </Field>
            <Field label="WhatsApp / Telefone" required error={errors.phone}>
              <input type="tel" placeholder="(75) 99999-9999" value={customer.phone} onChange={set('phone')} className={inp(errors.phone)} autoComplete="tel" inputMode="numeric" />
            </Field>
          </div>
          {/* Remember me */}
          <label className="flex items-start gap-3 cursor-pointer">
            <div onClick={() => setRememberData(v => !v)}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                rememberData ? 'bg-fb-blue border-fb-blue' : 'border-fb-border'
              }`}>
              {rememberData && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <input type="checkbox" className="sr-only" checked={rememberData} onChange={() => setRememberData(v => !v)} />
            <div>
              <p className="text-fb-text text-sm font-medium">Lembrar meus dados neste dispositivo</p>
              <p className="text-fb-gray text-xs mt-0.5">Preenchimento automático no próximo pedido</p>
            </div>
          </label>
        </div>

        {/* Delivery type */}
        <div className="fb-card px-5 py-4 space-y-3">
          <h2 className="font-bold text-fb-text text-sm flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-fb-blue text-white text-xs flex items-center justify-center font-bold">2</span>
            Forma de Entrega
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {([
              { v: 'delivery', l: '🛵 Delivery',  d: 'Recebo em casa' },
              { v: 'pickup',   l: '🏃 Retirada',   d: 'Busco no local' },
            ] as const).map(o => (
              <button key={o.v} onClick={() => setDeliveryType(o.v)}
                className={`py-3 px-3 rounded-xl border-2 transition-all text-left ${
                  deliveryType === o.v ? 'border-fb-blue bg-fb-blue-light' : 'border-fb-border-light bg-fb-bg hover:border-fb-border'
                }`}>
                <p className={`font-semibold text-sm ${deliveryType === o.v ? 'text-fb-blue' : 'text-fb-text'}`}>{o.l}</p>
                <p className="text-fb-gray text-xs mt-0.5">{o.d}</p>
              </button>
            ))}
          </div>

          {deliveryType === 'delivery' && (
            <div className="space-y-3 pt-1 animate-fade-in">
              <Field label="Rua / Avenida" required error={errors.street}>
                <input type="text" placeholder="Rua das Flores" value={customer.street} onChange={set('street')} className={inp(errors.street)} />
              </Field>
              <div className="grid grid-cols-3 gap-2">
                <Field label="Número" required error={errors.number}>
                  <input type="text" placeholder="123" value={customer.number} onChange={set('number')} className={inp(errors.number)} />
                </Field>
                <div className="col-span-2">
                  <Field label="Complemento">
                    <input type="text" placeholder="Apto, Bloco..." value={customer.complement} onChange={set('complement')} className={inp()} />
                  </Field>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Field label="Bairro" required error={errors.neighborhood}>
                  <input type="text" placeholder="Centro" value={customer.neighborhood} onChange={set('neighborhood')} className={inp(errors.neighborhood)} />
                </Field>
                <Field label="Cidade">
                  <input type="text" value={customer.city} onChange={set('city')} className={inp()} />
                </Field>
              </div>
              <Field label="Ponto de referência">
                <input type="text" placeholder="Próximo ao mercado..." value={customer.reference} onChange={set('reference')} className={inp()} />
              </Field>
            </div>
          )}
        </div>

        {/* Payment */}
        <div className="fb-card px-5 py-4 space-y-3">
          <h2 className="font-bold text-fb-text text-sm flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-fb-blue text-white text-xs flex items-center justify-center font-bold">3</span>
            Pagamento
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {([
              { v: 'pix',  l: 'PIX',     e: '🔑' },
              { v: 'cash', l: 'Dinheiro', e: '💵' },
              { v: 'card', l: 'Cartão',   e: '💳' },
            ] as const).map(o => (
              <button key={o.v} onClick={() => setPaymentMethod(o.v)}
                className={`py-3 px-2 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${
                  paymentMethod === o.v ? 'border-fb-blue bg-fb-blue-light' : 'border-fb-border-light bg-fb-bg hover:border-fb-border'
                }`}>
                <span className="text-xl">{o.e}</span>
                <span className={`text-xs font-semibold ${paymentMethod === o.v ? 'text-fb-blue' : 'text-fb-gray'}`}>{o.l}</span>
              </button>
            ))}
          </div>

          {paymentMethod === 'pix' && (
            <div className="bg-fb-blue-light border border-fb-blue/20 rounded-xl p-3 animate-fade-in">
              <p className="text-fb-blue text-sm font-medium">ℹ️ Você verá os dados do PIX na próxima etapa.</p>
            </div>
          )}
          {paymentMethod === 'cash' && (
            <div className="animate-fade-in">
              <Field label="Troco para quanto? (opcional)">
                <input type="text" placeholder="Ex: 50,00" value={changeFor} onChange={e => setChangeFor(e.target.value)} className={inp()} inputMode="decimal" />
              </Field>
            </div>
          )}
          {paymentMethod === 'card' && (
            <div className="bg-fb-bg border border-fb-border-light rounded-xl p-3 animate-fade-in">
              <p className="text-fb-gray text-sm">💳 Pagamento com cartão na entrega (débito ou crédito).</p>
            </div>
          )}
        </div>

        {/* Submit */}
        <button onClick={handleSubmit} disabled={submitting}
          className="btn-fb-primary w-full py-4 rounded-xl text-base flex items-center justify-center gap-2 disabled:opacity-60">
          {submitting ? '⏳ Processando...' : (
            paymentMethod === 'pix'
              ? <><span>🔑</span> Ver dados do PIX </>
              : <><span>💬</span> Confirmar via WhatsApp </>
          )}
        </button>
        <p className="text-center text-fb-muted text-xs">
          Você será direcionado para o WhatsApp da Faceburguer.
        </p>
      </div>
    </div>
  );
}
