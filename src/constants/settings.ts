export const SETTINGS = {
  restaurantName: 'Faceburguer',
  tagline: 'Hamburgueria & Delivery',

  // Número real encontrado no cardápio
  whatsappNumber: '75988111183',
  whatsappDisplay: '(75) 98811-1183',

  instagram: '@faceburguerpa',
  instagramUrl: 'https://www.instagram.com/faceburguerpa/',
  facebookUrl: 'https://www.facebook.com/Faceburguer1/',

  address: 'Paulo Afonso',
  city: 'Paulo Afonso',
  state: 'BA',
  fullAddress: 'Paulo Afonso - BA',

  googleMapsUrl: 'https://maps.google.com/maps?q=Faceburguer+Paulo+Afonso+BA',

  hours: [
    { day: 'Terça a Sexta',       time: '18h – 23h' },
    { day: 'Sábado e Domingo',    time: '17h – 00h' },
    { day: 'Segunda-feira',       time: 'Fechado' },
  ],

  // ⚠️ Substituir pela chave Pix real antes de publicar
  pixKey: '75.988.11-1183',
  pixHolder: 'Faceburguer',
  pixBank: 'Banco do Brasil / Nubank',
} as const;
