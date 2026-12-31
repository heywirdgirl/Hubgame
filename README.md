Hubgame/
├── public/                  # Static assets (Godot 4 web exports, images, icons)
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── admin/           # Admin dashboard (Supabase Auth & game management)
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
│   ├── lib/                 # Utility functions, Supabase client & data helpers
│   │   └── games.ts         # Game queries/helpers
│   └── stores/              # Global state management
│       └── useGameStore.ts  # Zustand store for high scores, etc.
├── supabase/
│   └── schema.sql           # Database schema, RLS policies & play-count RPC
├── .env.example             # Environment variables template (NEXT_PUBLIC_SUPABASE_*)
├── .gitignore               # Git ignore rules (Next.js, OpenNext build & Wrangler state)
├── metadata.json            # Project metadata
├── next-env.d.ts            # Next.js TypeScript declarations
├── next.config.js           # Next.js configuration
├── open-next.config.ts      # OpenNext configuration for Cloudflare Workers
├── package-lock.json        # npm lockfile
├── package.json             # Project dependencies and scripts (incl. cf:preview / cf:deploy)
├── postcss.config.mjs       # PostCSS config (Tailwind CSS v4)
├── README.md                # Project documentation
├── tsconfig.json            # TypeScript configuration
└── wrangler.jsonc           # Cloudflare Workers config (name: hubgame)[span_0](start_span)[span_0](end_span)
