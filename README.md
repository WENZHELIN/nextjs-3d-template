# Next.js 3D Portfolio Template

A **production-ready** Next.js template for building 3D web portfolio experiences. Features modular architecture with git branch-based feature management, targeting **$0/month** hosting costs.

## Tech Stack

```
┌─────────────────────────────────────────────────────────────────┐
│                         Deployment                               │
│                    Vercel (Free Tier)                            │
│         Next.js 15 + Edge Functions + Auto SSL + CDN             │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────────┐
│   Supabase    │    │ Cloudflare R2 │    │  Cloudflare CDN   │
│   (Free)      │    │    (Free)     │    │      (Free)       │
├───────────────┤    ├───────────────┤    ├───────────────────┤
│ • PostgreSQL  │    │ • 3D Models   │    │ • R2 Acceleration │
│ • Auth        │    │ • Textures    │    │ • Global Edge     │
│ • pgvector    │    │ • Media       │    │                   │
│ • Realtime    │    │ • Zero Egress │    │                   │
└───────────────┘    └───────────────┘    └───────────────────┘
```

## Quick Start

```bash
# Clone the template
git clone https://github.com/yourusername/nextjs-3d-template.git my-project
cd my-project

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run database migrations
pnpm db:push

# Start development server
pnpm dev
```

## Feature Branches

This template uses a modular branch strategy. The `main` branch contains the full-stack foundation, and feature branches add specific 3D capabilities.

### Available Features

| Branch | Description | Dependencies |
|--------|-------------|--------------|
| `main` | Full-stack foundation (Auth, Admin, API, DB) | Supabase, R2, Zod |
| `feature/r3f-basic` | React Three Fiber basics | @react-three/fiber, drei, three |
| `feature/shaders` | Custom GLSL shaders | glslify, raw-loader |
| `feature/particles` | GPU particle systems | (based on r3f-basic) |
| `feature/physics` | Rapier physics engine | @react-three/rapier |
| `feature/scroll` | Scroll animations | GSAP, ScrollTrigger |
| `feature/audio` | Audio visualization | Tone.js |
| `feature/post-processing` | Visual effects | @react-three/postprocessing |
| `feature/webxr` | AR/VR support | @react-three/xr |
| `feature/ai` | AI chat & RAG | Vercel AI SDK, pgvector |

### Adding Features

```bash
# Add 3D capabilities
pnpm add @react-three/fiber @react-three/drei three
pnpm add -D @types/three

# Add particle systems (after r3f-basic)
# No additional deps needed

# Add custom shaders
pnpm add glslify glslify-loader raw-loader

# Add physics
pnpm add @react-three/rapier

# Add scroll animations
pnpm add gsap @gsap/react

# Add audio
pnpm add tone

# Add post-processing
pnpm add @react-three/postprocessing postprocessing

# Add WebXR
pnpm add @react-three/xr

# Add AI features
pnpm add ai @ai-sdk/openai
```

## Project Structure

```
nextjs-3d-template/
├── .github/workflows/      # CI/CD
├── src/
│   ├── app/
│   │   ├── (public)/       # Public pages
│   │   ├── (admin)/        # Admin dashboard
│   │   ├── api/            # API routes
│   │   └── auth/           # Authentication
│   ├── components/
│   │   ├── canvas/         # 3D components
│   │   │   ├── materials/  # Shader materials
│   │   │   ├── particles/  # Particle systems
│   │   │   ├── physics/    # Physics components
│   │   │   ├── scroll/     # Scroll controls
│   │   │   ├── effects/    # Post-processing
│   │   │   ├── audio/      # Audio visualization
│   │   │   └── xr/         # WebXR components
│   │   ├── ui/             # UI components
│   │   └── layout/         # Layout components
│   ├── hooks/              # React hooks
│   ├── lib/                # Utilities
│   │   ├── supabase/       # Supabase clients
│   │   └── r2/             # R2 client
│   ├── shaders/            # GLSL shaders
│   └── types/              # TypeScript types
├── supabase/
│   └── migrations/         # Database migrations
└── public/                 # Static assets
```

## Configuration

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx

# Cloudflare R2
R2_ACCOUNT_ID=xxx
R2_ACCESS_KEY_ID=xxx
R2_SECRET_ACCESS_KEY=xxx
R2_BUCKET_NAME=portfolio-3d-assets
NEXT_PUBLIC_R2_PUBLIC_URL=https://assets.yourdomain.com

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# AI (optional)
OPENAI_API_KEY=xxx
```

### Next.js Config for Shaders

```javascript
// next.config.mjs
const nextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      use: ['raw-loader', 'glslify-loader'],
    });
    return config;
  },
};
```

## Usage Examples

### Basic 3D Scene

```tsx
import { Scene, Experience, Model } from "@/components/canvas";

export default function Page() {
  return (
    <Scene className="h-screen">
      <Experience>
        <Model url="/models/my-model.glb" autoRotate />
      </Experience>
    </Scene>
  );
}
```

### With Physics

```tsx
import { Scene, Experience } from "@/components/canvas";
import { PhysicsWorld, PhysicsBox, PhysicsGround } from "@/components/canvas/physics";

export default function PhysicsDemo() {
  return (
    <Scene className="h-screen">
      <Experience>
        <PhysicsWorld gravity={[0, -9.81, 0]}>
          <PhysicsBox position={[0, 5, 0]} />
          <PhysicsGround />
        </PhysicsWorld>
      </Experience>
    </Scene>
  );
}
```

### With Post-Processing

```tsx
import { Scene, Experience, Model } from "@/components/canvas";
import { Effects } from "@/components/canvas/effects";

export default function EffectsDemo() {
  return (
    <Scene className="h-screen">
      <Experience>
        <Model url="/models/my-model.glb" />
      </Experience>
      <Effects bloom bloomIntensity={1.5} vignette />
    </Scene>
  );
}
```

### Scroll Animation

```tsx
"use client";
import { useFadeIn, useParallax } from "@/hooks";

export default function ScrollPage() {
  const fadeRef = useFadeIn<HTMLDivElement>();
  const parallaxRef = useParallax<HTMLDivElement>(0.5);

  return (
    <>
      <div ref={fadeRef} style={{ opacity: 0, transform: 'translateY(50px)' }}>
        Fades in on scroll
      </div>
      <div ref={parallaxRef}>
        Parallax effect
      </div>
    </>
  );
}
```

## Database Schema

```sql
-- Works/Projects
create table works (
  id uuid primary key,
  user_id uuid references auth.users(id),
  title text not null,
  slug text unique not null,
  description text,
  thumbnail_url text,
  is_published boolean default false,
  is_featured boolean default false,
  metadata jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3D Models
create table models (
  id uuid primary key,
  work_id uuid references works(id),
  name text not null,
  r2_key text not null,
  file_type text,
  file_size bigint,
  transform jsonb default '{"position": [0,0,0], "rotation": [0,0,0], "scale": [1,1,1]}',
  created_at timestamptz default now()
);
```

## Cost Analysis

| Service | Item | Free Tier | Expected Usage |
|---------|------|-----------|----------------|
| **Vercel** | Bandwidth | 100 GB/mo | ~20 GB |
| | Serverless | 100 GB-Hrs | ~5 GB-Hrs |
| **Supabase** | Database | 500 MB | ~50 MB |
| | Auth | 50K MAU | ~1 |
| **R2** | Storage | 10 GB | ~5 GB |
| | Reads | 10M/mo | ~100K |
| | Egress | **Free** | ∞ |

**Estimated Monthly Cost: $0**

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Manual

```bash
pnpm build
pnpm start
```

## Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm format       # Format with Prettier
pnpm db:generate  # Generate Supabase types
pnpm db:push      # Push database migrations
pnpm db:reset     # Reset database
```

## License

MIT

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
