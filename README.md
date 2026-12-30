# Mini-Game Portal (Next.js)

A high-performance, SEO-optimized mini-game portal built with Next.js (App Router), Tailwind CSS v4, and Zustand. Designed to host and play Godot 4 web exports.

## 📂 Project Structure

```text
.
├── public/                  # Static assets (Godot game files, images, icons)
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── game/            
│   │   │   └── [slug]/      
│   │   │       └── page.tsx # Game Details Page (SEO optimized, metadata)
│   │   ├── play/            
│   │   │   └── [slug]/      
│   │   │       └── page.tsx # Game Play Page (Loads the actual game iframe/canvas)
│   │   ├── globals.css      # Global CSS & Tailwind imports
│   │   ├── layout.tsx       # Root HTML layout
│   │   └── page.tsx         # Home Page (Game grid)
│   ├── components/          # Reusable React components
│   │   └── GameCard.tsx     # Card component for game listings
│   ├── lib/                 # Utility functions and static data
│   │   └── games.ts         # Game database/list
│   └── stores/              # Global state management
│       └── useGameStore.ts  # Zustand store for high scores, etc.
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules (configured for Next.js)
├── next.config.js           # Next.js configuration
├── package.json             # Project dependencies and scripts
├── postcss.config.mjs       # PostCSS config (Tailwind CSS v4)
└── tsconfig.json            # TypeScript configuration
```

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server:**
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Cloudflare Workers

The application is configured to build and run on Cloudflare Workers through
OpenNext. Install dependencies once, then use either local preview or deploy:

```bash
npm run cf:preview
npm run cf:deploy
```

Before the first deploy, authenticate Wrangler and select the intended
Cloudflare account:

```bash
npx wrangler login
npx wrangler whoami
```

The Worker name is configured as `hubgame` in `wrangler.jsonc`. To use a
different name, change it in both `name` and `WORKER_SELF_REFERENCE.service`.
Build output and local Wrangler state are intentionally ignored by Git.

Create the required runtime secrets in Cloudflare and provide the
`NEXT_PUBLIC_SUPABASE_*` values before building. Public Next.js variables are
embedded at build time.
Cloudflare environment variables and custom domains can be managed in the
Worker's dashboard after deployment.

## Supabase

Create a Supabase project, then add these values to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
```

Apply `supabase/schema.sql` from the Supabase SQL Editor. It creates the
`games` table, public read policies, admin CRUD policies, and the play-count
RPC. Add the user UUID that should manage games to `admin_users` after creating
the first Supabase Auth account.

For Google login, enable Google in Supabase Authentication and add the
Cloudflare/localhost redirect URL for `/admin`.

## 🛠️ Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand
- **Animations:** Motion (Framer Motion)
- **Icons:** Lucide React
