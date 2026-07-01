import type { OrderData } from '../types';
import { SETTINGS } from '../constants/settings';

function paymentLabel(order: OrderData): string {
  if (order.paymentMethod === 'pix')  return '💳 PIX (comprovante enviado)';
  if (order.paymentMethod === 'card') return '💳 Cartão na entrega';
  const change = order.changeFor ? `\n   Troco para: R$ ${order.changeFor}` : '';
  return `💵 Dinheiro${change}`;
}

function deliveryLabel(order: OrderData): string {
  if (order.deliveryType === 'pickup') return '🏃 Retirada no local';
  return '🛵 Delivery';
}

function addressBlock(order: OrderData): string {
  if (order.deliveryType === 'pickup') return '';
  const { street, number, complement, neighborhood, city, reference } = order.customer;
  const lines = [
    `\n📍 *Endereço:*`,
    `${street}, ${number}${complement ? ` - ${complement}` : ''}`,
    `${neighborhood} - ${city}`,
  ];
  if (reference) lines.push(`Referência: ${reference}`);
  return lines.join('\n');
}

export function generateWhatsAppMessage(order: OrderData): string {
  const itemLines = order.items
    .map(item => {
      const extrasLines = item.selectedExtras.length
        ? '\n' + item.selectedExtras.map(e => `   + ${e.name} (+R$ ${e.price.toFixed(2).replace('.', ',')})`).join('\n')
        : '';
      const obs = item.observation ? `\n   📝 ${item.observation}` : '';
      return `${item.quantity}x *${item.product.name}*${extrasLines}${obs}`;
    })
    .join('\n\n');

  const msg = `
🍔 *NOVO PEDIDO - FACEBURGUER*
━━━━━━━━━━━━━━━━━━━━━━━━

👤 *Cliente:* ${order.customer.name}
📞 *Telefone:* ${order.customer.phone}

${deliveryLabel(order)}${addressBlock(order)}

━━━━━━━━━━━━━━━━━━━━━━━━
🛒 *Itens do Pedido:*

${itemLines}

━━━━━━━━━━━━━━━━━━━━━━━━
💳 *Pagamento:* ${paymentLabel(order)}

💰 *Total: R$ ${order.total.toFixed(2).replace('.', ',')}*
━━━━━━━━━━━━━━━━━━━━━━━━
_Pedido via site ${SETTINGS.restaurantName}_
`.trim();

  return encodeURIComponent(msg);
}

export function buildWhatsAppUrl(order: OrderData): string {
  return `https://wa.me/${SETTINGS.whatsappNumber}?text=${generateWhatsAppMessage(order)}`;
}
