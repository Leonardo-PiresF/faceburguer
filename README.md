# 🍔 Faceburguer | Sistema de Pedidos Online

MVP de sistema de pedidos online para a **Faceburguer**, hamburgueria artesanal em Paulo Afonso - BA.

---

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite 5**
- **Tailwind CSS 3**
- **React Router DOM 6**
- 100% front-end (sem back-end, sem banco de dados)
- Hospedagem: **Vercel**

---

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── cart/
│   │   ├── CartDrawer.tsx        # Painel lateral do carrinho
│   │   ├── CartItemRow.tsx       # Item individual no carrinho
│   │   └── FloatingCartButton.tsx # Botão flutuante no mobile
│   ├── menu/
│   │   ├── MenuSection.tsx       # Seção completa do cardápio
│   │   ├── ProductCard.tsx       # Card de produto
│   │   └── ProductModal.tsx      # Modal para adicionar ao carrinho
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Diferenciais.tsx
│   ├── MaisVendidos.tsx
│   └── Footer.tsx
├── context/
│   └── CartContext.tsx           # Estado global do carrinho
├── constants/
│   ├── menu.ts                   # Cardápio completo
│   └── settings.ts               # ⚠️ Configurações da loja
├── hooks/
│   └── useLocalStorage.ts
├── pages/
│   ├── HomePage.tsx
│   ├── CheckoutPage.tsx
│   └── PixPage.tsx
├── types/
│   └── index.ts
└── utils/
    ├── format.ts                 # Formatação de moeda e telefone
    └── whatsapp.ts               # Gerador da mensagem do WhatsApp
```

---

## ⚙️ Configuração Obrigatória (antes de publicar)

Abra o arquivo **`src/constants/settings.ts`** e substitua todos os campos marcados com `⚠️ PLACEHOLDER`:

| Campo | O que trocar |
|-------|-------------|
| `whatsappNumber` | Número do WhatsApp sem formatação (ex: `75912345678`) |
| `pixKey` | Chave PIX real (CPF, CNPJ, e-mail ou aleatória) |
| `pixHolder` | Nome do titular da conta PIX |
| `pixBank` | Nome do banco |
| `googleMapsUrl` | Link real do Google Maps |
| `cep` | CEP real da loja |

---

## 🛠️ Como executar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Acessar no navegador
# http://localhost:5173
```

---

## 🌐 Deploy na Vercel

1. Faça push do projeto para um repositório GitHub
2. Importe o projeto na [Vercel](https://vercel.com)
3. As configurações são detectadas automaticamente (Vite)
4. O arquivo `vercel.json` já está configurado para roteamento client-side

```bash
# OU via Vercel CLI
npm i -g vercel
vercel
```

---

## 🍔 Fluxo do Sistema

```
HOME
 └─► Cardápio
      └─► Modal do Produto (adicionais, quantidade, observação)
           └─► Carrinho (drawer lateral)
                └─► Checkout (dados pessoais, endereço, pagamento)
                     ├─► PIX → Tela de PIX (QR Code + chave)
                     │         └─► "Já paguei" → WhatsApp ✅
                     └─► Dinheiro / Cartão → WhatsApp diretamente ✅
```

---

## 💾 localStorage

| Chave | Dados salvos |
|-------|-------------|
| `faceburguer:cart` | Carrinho completo (produtos + adicionais + quantidades) |
| `faceburguer:customer` | Dados do cliente (quando "Lembrar meus dados" está ativo) |

---

## 📱 Funcionalidades

- ✅ Hero section com identidade Faceburguer (dark + fire orange)
- ✅ Seção de diferenciais
- ✅ Mais Vendidos (4 destaques)
- ✅ Cardápio completo com 5 categorias e 22 produtos
- ✅ Adicionais por produto
- ✅ Observação por item
- ✅ Carrinho persistente (localStorage)
- ✅ Dados do cliente persistentes ("Lembrar meus dados")
- ✅ Checkout com delivery ou retirada
- ✅ PIX / Dinheiro / Cartão
- ✅ Tela PIX com QR Code gerado e copiar chave
- ✅ Mensagem formatada no WhatsApp
- ✅ Responsivo (mobile-first)
- ✅ Animações e microinterações
- ✅ Botão flutuante no mobile

---

## 🎨 Design

**Paleta:**
- Background: `#0C0A09`
- Surface: `#1C1917`
- Accent: `#F97316` (fire orange)
- Typography display: Bebas Neue
- Typography body: Poppins

---

## 📞 Suporte

Para dúvidas sobre customização ou deploy, entre em contato.

> Desenvolvido como case de portfólio, MVP pronto para apresentação ao cliente.
