# Serene Saffron

Modern e-commerce platform for premium saffron products.

## Quick Start

```bash
npm install
cp .env.example .env
# Edit .env with your MongoDB credentials
npm run dev:all
```

---

## Features

- MongoDB cloud database integration
- Product image galleries with multiple images
- Discount system with badges
- Dynamic category filtering
- Shopping cart & checkout
- Coupon code support
- Responsive mobile-first design

---

## Project Structure

```
src/
├── services/api.ts       # API service layer
├── lib/mongodb.ts        # MongoDB connection
├── components/           # React components
├── pages/                # Page components
├── context/              # State management
└── types/                # TypeScript types
server.js                 # Backend API server
```



## Technologies

React • TypeScript • Vite • Node.js • Express • MongoDB • Tailwind CSS

---

## Scripts

```bash
npm run dev:all    # Run both servers
npm run dev        # Frontend only
npm run server     # Backend only
npm run build      # Production build
```

---

## Environment

Copy `.env.example` to `.env` and configure your MongoDB connection string.

---

## Deployment

Deploy backend as serverless function and frontend static files to Vercel/Netlify. Configure environment variables on the hosting platform.
