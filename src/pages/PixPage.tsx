import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { formatCurrency } from '../utils/format';
import { SETTINGS } from '../constants/settings';
import type { OrderData } from '../types';

export default function PixPage() {
  const { state }  = useLocation();
  const navigate   = useNavigate();
  const { clearCart } = useCart();
  const orderData  = state?.orderData as OrderData | undefined;

  const [copied,  setCopied]  = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => { if (!orderData) navigate('/'); }, [orderData, navigate]);
  if (!orderData) return null;

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(SETTINGS.pixKey); }
    catch {
      const el = Object.assign(document.createElement('textarea'), { value: SETTINGS.pixKey, style: 'position:fixed;opacity:0' });
      document.body.appendChild(el); el.focus(); el.select(); document.execCommand('copy'); document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleConfirm = () => {
    setSending(true);
    window.open(buildWhatsAppUrl(orderData), '_blank');
    clearCart();
    setTimeout(() => navigate('/'), 600);
  };

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(SETTINGS.pixKey)}&bgcolor=FFFFFF&color=1877F2&margin=12&qzone=1`;

  return (
    <div className="min-h-screen bg-fb-bg pt-14 pb-24 sm:pb-8 flex items-start sm:items-center justify-center px-4 py-6">
      <div className="w-full max-w-md animate-scale-in">

        {/* Back */}
        <button onClick={() => navigate('/checkout')}
          className="flex items-center gap-1.5 text-fb-blue text-sm font-semibold hover:underline mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </button>

        {/* Main card */}
        <div className="fb-card overflow-hidden">

          {/* Header */}
          <div className="bg-fb-blue px-6 py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="font-bebas text-3xl text-white tracking-wide">PAGAMENTO VIA PIX</h1>
            <p className="text-white/75 text-sm mt-1">Pedido recebido com sucesso!</p>
          </div>

          <div className="px-6 py-6 space-y-5">

            {/* Total */}
            <div className="bg-fb-blue-light rounded-xl p-4 text-center">
              <p className="text-fb-gray text-xs uppercase tracking-widest mb-1 font-medium">Valor total</p>
              <p className="text-fb-blue font-bold text-4xl">{formatCurrency(orderData.total)}</p>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center gap-2">
              <p className="text-fb-gray text-sm font-medium">📱 Escaneie com o app do banco</p>
              <div className="p-3 rounded-2xl border-2 border-fb-border-light bg-white">
                <img src={qrUrl} alt="QR Code PIX" width={200} height={200} className="rounded-lg"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              </div>
              <p className="text-fb-muted text-xs">QR Code PIX · Faceburguer</p>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-fb-border-light" />
              <span className="text-fb-muted text-xs font-medium uppercase tracking-wider">ou copie a chave</span>
              <div className="flex-1 h-px bg-fb-border-light" />
            </div>

            {/* PIX Key */}
            <div className="bg-fb-bg rounded-xl border border-fb-border-light p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="overflow-hidden">
                  <p className="text-fb-muted text-[10px] uppercase tracking-widest font-medium mb-0.5">{SETTINGS.pixBank}</p>
                  <p className="text-fb-text font-mono text-sm font-bold truncate">{SETTINGS.pixKey}</p>
                  <p className="text-fb-muted text-[10px] mt-0.5">{SETTINGS.pixHolder}</p>
                </div>
                <button onClick={handleCopy}
                  className={`shrink-0 flex flex-col items-center gap-1 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                    copied
                      ? 'bg-fb-green/10 border border-fb-green/30 text-fb-green'
                      : 'bg-fb-blue-light border border-fb-blue/20 text-fb-blue hover:bg-fb-blue hover:text-white'
                  }`}
                  aria-label="Copiar chave PIX">
                  {copied ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      Copiado!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
              <span className="text-xl shrink-0">⚠️</span>
              <div>
                <p className="text-amber-700 font-semibold text-sm">Importante!</p>
                <p className="text-amber-600 text-xs leading-relaxed mt-0.5">
                  Após pagar, <strong>envie o comprovante pelo WhatsApp</strong> para darmos início ao preparo do seu pedido.
                </p>
              </div>
            </div>

            {/* Confirm button */}
            <button onClick={handleConfirm} disabled={sending}
              className="btn-fb-primary w-full py-4 rounded-xl text-base flex items-center justify-center gap-2 disabled:opacity-70">
              {sending ? <span className="animate-spin">⏳</span> : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Já realizei o pagamento
                </>
              )}
            </button>

            <p className="text-center text-fb-muted text-xs">
              Ao clicar, abriremos o WhatsApp para você enviar o comprovante.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
