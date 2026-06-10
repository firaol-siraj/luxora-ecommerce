# LUXORA

**Premium Shopping. Exceptional Experience.**

A portfolio-grade ecommerce frontend built with React 19, TypeScript, and modern tooling. Live product data from [DummyJSON](https://dummyjson.com).

![LUXORA](public/favicon.svg)

## Live Demo

Deploy to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/luxora)

## Features

- **Product catalog** — browse, search, filter, sort, paginate
- **Product details** — image gallery (Swiper), reviews, related products
- **Shopping cart** — persistent cart with drawer, quantity controls, totals
- **Wishlist** — save products, move to cart
- **Checkout** — validated forms (React Hook Form + Zod), mock payment
- **Dashboard** — order history, profile settings, theme toggle
- **Dark / light mode** — system preference support, no flash
- **Responsive** — mobile-first, polished on all screen sizes
- **Animations** — Framer Motion page transitions, micro-interactions

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Server state | TanStack Query |
| Client state | Zustand + localStorage |
| Forms | React Hook Form + Zod |
| HTTP | Axios |
| Animation | Framer Motion |
| Carousel | Swiper.js |
| Icons | Lucide React |
| API | DummyJSON |
| Deploy | Vercel |

## Getting Started

```bash
# Clone and install
git clone https://github.com/YOUR_USERNAME/luxora.git
cd luxora
npm install

# Environment
cp .env.example .env

# Development
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Environment Variables

```bash
VITE_API_BASE_URL=https://dummyjson.com
```

## Project Structure

```
src/
├── app/           # App shell, providers, router
├── components/    # UI, layout, product, cart, checkout
├── config/        # Env, query client
├── features/      # Feature hooks, schemas
├── hooks/         # Shared hooks
├── lib/           # Utilities, constants
├── pages/         # Route-level pages
├── services/      # API client, mappers
├── stores/        # Zustand stores
├── styles/        # Global CSS, design tokens
└── types/         # TypeScript types
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, trending products, categories |
| `/shop` | Product catalog with filters |
| `/product/:id` | Product detail page |
| `/cart` | Shopping cart |
| `/wishlist` | Saved products |
| `/checkout` | Checkout flow |
| `/checkout/success` | Order confirmation |
| `/dashboard/orders` | Order history |
| `/dashboard/profile` | Profile & theme |
| `/about` | About page |
| `/contact` | Contact form |
| `/design-system` | UI component showcase |

## Architecture Highlights

- **Layered API** — `Page → Hook → TanStack Query → API → Mapper → Domain type`
- **URL-driven shop filters** — shareable search/filter URLs
- **Route guards** — checkout blocked when cart is empty
- **Layout variants** — main layout vs minimal checkout layout
- **Code splitting** — lazy-loaded routes
- **Error boundary** — graceful crash recovery

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Set `VITE_API_BASE_URL=https://dummyjson.com`
4. Deploy — `vercel.json` handles SPA routing

## License

MIT
