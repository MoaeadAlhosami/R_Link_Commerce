# RLink Store

E-commerce storefront built with Next.js, TypeScript, and Tailwind CSS.

## Setup

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```
NEXT_PUBLIC_API_BASE_URL=https://front-test.r-link.io/api-user
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- TanStack Query v5
- Radix UI
- Framer Motion

## Project Structure

```
src/
  app/              # Pages and routes
  components/       # React components
  context/          # React context providers
  lib/              # Utilities and API client
```

## Features

- Product catalog with filtering and sorting
- Category browsing
- Shopping cart (localStorage)
- Product quick view modal
- Responsive design
- Image optimization
