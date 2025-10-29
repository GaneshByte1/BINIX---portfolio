# BINIX — Portfolio

Creative developer portfolio built with Next.js, React Three Fiber, and GSAP.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** + TypeScript
- **React Three Fiber** + Drei + Postprocessing (3D graphics)
- **GSAP** (Animations)
- **Zustand** (State management)
- **Lenis** (Smooth scrolling)
- **Sentry** (Error tracking)
- **Resend** (Email API)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Lint code
- `npm run typecheck` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## Project Structure

```
├── app/              # Next.js App Router pages and layouts
├── components/       # Reusable React components
│   └── canvas/       # R3F canvas and scene components
├── scenes/           # 3D scenes and experiences
├── lib/              # Utility functions and helpers
├── state/            # Zustand state stores
└── public/           # Static assets
```

## Path Aliases

- `@/components/*` - Components directory
- `@/lib/*` - Utilities and helpers
- `@/scenes/*` - 3D scenes
- `@/state/*` - State management

## Development

The project uses Husky with lint-staged to run linting and formatting on commit.

All code is strictly typed (no implicit `any`) and follows ESLint + Prettier rules.

## License

Private — All rights reserved.
