# TalentBridge

A career platform for the people doing the job search. Intelligent matching, real career guidance, and transparent hiring — built as a restrained, editorial, content-first product in the Stripe / Linear / Notion / Vercel family.

> This is a front-end build. Data is currently mocked in `lib/` and component fixtures; there is no backend or persistence layer yet.

## Tech stack

- **[Next.js 15](https://nextjs.org/)** — App Router, React Server Components
- **[React 19](https://react.dev/)** + **TypeScript**
- **[Tailwind CSS v3](https://tailwindcss.com/)** — design tokens defined in `tailwind.config.ts`
- **[Radix UI](https://www.radix-ui.com/)** primitives + shadcn-style components in `components/ui`
- **[Framer Motion](https://www.framer.com/motion/)** — page and list transitions
- **[Lucide](https://lucide.dev/)** — icons (stroke 1.75, no filled icons)
- **[dnd-kit](https://dndkit.com/)** — drag-and-drop

## Getting started

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the dev server                         |
| `npm run build`     | Production build                             |
| `npm run start`     | Serve the production build                   |
| `npm run lint`      | Run ESLint (`eslint-config-next`)            |
| `npm run typecheck` | Type-check with `tsc --noEmit`               |

## Routes

| Path                          | Description                                              |
| ----------------------------- | -------------------------------------------------------- |
| `/`                           | Marketing landing page                                   |
| `/design`                     | Design-system component showcase (the visual contract)   |
| `/signin`, `/signup`          | Authentication                                           |
| `/forgot-password`            | Password recovery                                        |
| `/verify-email`, `/verify-2fa`| Verification flows                                       |
| `/onboarding`                 | 6-step job-seeker onboarding wizard (step synced to URL) |
| `/dashboard`                  | Job-seeker dashboard inside the persistent app shell     |
| `/jobs`                       | Job search with filters, sorting, and pagination         |
| `/jobs/[slug]`                | Job detail with a sticky application sidebar             |
| `/applications`               | Application tracking                                      |
| `/profile`                    | User profile                                             |

## Project structure

```
app/
  (auth)/        Auth route group — shared layout + signin/signup/verify flows
  (app)/         Authenticated route group — persistent shell (sidebar + topbar)
    dashboard/   Dashboard
    jobs/        Job search + [slug] detail
    applications/
    profile/
  design/        Design-system showcase
  onboarding/    Onboarding wizard
  layout.tsx     Root layout — fonts, theme provider, toast provider

components/
  ui/            Reusable design-system primitives (barrel: @/components/ui)
  app-shell/     Sidebar, topbar, nav, company logo
  marketing/     Landing-page sections
  auth/          Auth forms
  onboarding/    Wizard steps and inputs
  dashboard/     Dashboard widgets
  jobs/          Search filters, results, and detail pieces
  applications/  Application-tracking pieces
  profile/       Profile pieces
  icons/         Brand SVGs

lib/             Validators, utilities, and mock data
```

## Design system

The visual language is non-negotiable and applies to every screen. Highlights:

- **No** gradients, glassmorphism, floating blobs, neon/glowing shadows, emoji in UI labels, hype copy, or autoplay carousels.
- **Color** via CSS variables with full light/dark support. Pages sit on `--paper`, cards on `--surface`. One CTA color per screen; accent used on ≤2–3 elements.
- **Type** Inter (UI) + JetBrains Mono. Hero capped at 48–60px.
- **Spacing** on a 4px grid. Container max 1200px. Radius 4/8/12, full-round reserved for chips/tags.
- **Motion** with a shared easing curve; durations 150/200/320ms. Skeletons over spinners.
- **Accessibility** is mandatory: visible 2px focus rings, WCAG AA contrast, real labels, focus-trapped modals, full keyboard nav, and a skip-to-content link on every page.

The full specification lives in `Prompts/Part1.md`, and `/design` renders every component as a living reference.

## Development notes

The product is built one module at a time from the specs in `Prompts/`. Each module reuses the Module 1 component library — import from the `@/components/ui` barrel rather than re-implementing primitives. After UI work, verify with:

```bash
npm run typecheck
npm run build
```
## More Updates are coming
