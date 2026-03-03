# Elegant Vows - Vite + React Application

A modern wedding planning website built with **Vite** and **React** (not Next.js).

## Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI + shadcn/ui
- **State Management**: TanStack Query (React Query)
- **Backend**: Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **TypeScript**: Full TypeScript support

## Project Structure

```
Elegant-Vows/
├── client/              # React frontend application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utilities and configurations
│   │   └── assets/      # Images and static assets
│   ├── public/          # Public static files
│   └── index.html       # HTML entry point
├── server/              # Express backend server
├── shared/              # Shared types and schemas
└── vite.config.ts       # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server (runs both client and server)
npm run dev

# Or run client only on port 5172
npm run dev:client
```

The application will be available at `http://localhost:5172`

### Building for Production

```bash
# Build client (Vite) - creates dist/ with index.html
npm run build

# Preview the production build locally
npm run preview
```

The build output will be in the `dist/` directory with `index.html` and all static assets. This is a pure static build that can be deployed to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## Key Features

- ✅ Pure Vite + React setup (no Next.js)
- ✅ Client-side routing with Wouter
- ✅ Hot Module Replacement (HMR) in development
- ✅ TypeScript throughout
- ✅ Tailwind CSS for styling
- ✅ Component-based architecture
- ✅ Static build output (dist/ with index.html)
- ✅ No server bundle (index.cjs) - pure client-side build

## Scripts

- `npm run dev` - Start development server (with Express backend)
- `npm run dev:client` - Start Vite dev server only (client-side only)
- `npm run build` - Build client for production (creates `dist/` with `index.html`)
- `npm run preview` - Preview production build locally
- `npm run check` - Type check with TypeScript
- `npm run db:push` - Push database schema changes

## Configuration

- **Vite Config**: `vite.config.ts`
- **TypeScript Config**: `tsconfig.json`
- **Tailwind Config**: Integrated via `@tailwindcss/vite` plugin
- **PostCSS Config**: `postcss.config.js`

## Notes

- This project uses **Vite** as the build tool, not Next.js
- Routing is handled by **Wouter**, a lightweight React router
- The `next-themes` package is used for theme management (not related to Next.js framework)
