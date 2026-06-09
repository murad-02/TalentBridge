# TalentBridge — Module-by-Module Build Prompts

> A working document containing copy-paste-ready prompts for building TalentBridge module by module using AI coding tools (Cursor, Claude Code, v0, Lovable, Bolt, etc.).

**How to use this document:**
1. Read **Part 1 — Design System Foundation** in full. This is the design law of the platform.
2. When building any module, paste **Part 1** + the specific **Module Prompt** into your AI coding tool.
3. Build modules in the order listed. Earlier modules establish components that later modules reuse.

---

## Part 1 — Design System Foundation

> Paste this entire section with every module prompt. It defines the look, feel, and rules that make TalentBridge feel like a serious editorial product, not a generic AI-generated SaaS dashboard.

### 1.1 Design Philosophy

TalentBridge is a career platform for serious adults making serious decisions about their work life. The interface should feel like reading a well-designed newspaper or working in a high-end professional tool — restrained, confident, content-first.

**The product belongs in this family:** Stripe, Linear, Notion, Vercel, Pitch, Mercury, Ramp.

**The product does NOT belong in this family:** generic AI-generated SaaS dashboards, "modern" landing pages with floating gradient blobs, glassmorphism portfolios, neon dark-mode demos.

### 1.2 Hard Rules — Things to AVOID

These are non-negotiable. The UI must not include any of the following:

- **No gradient backgrounds** behind hero sections, cards, or buttons. No purple-to-blue, no pink-to-orange, no animated mesh gradients. Solid colors only.
- **No glassmorphism / frosted glass.** No `backdrop-blur` cards floating over abstract backgrounds.
- **No floating shapes, blobs, or 3D mesh in backgrounds.** Backgrounds are flat and quiet.
- **No emoji in UI labels, headers, or buttons.** No "✨ Welcome back!" or "🚀 Get started". Words only.
- **No oversized hero text** at unreasonable sizes (90px+). Hero headings cap at 56-60px desktop, 36px mobile.
- **No fully-rounded pill buttons.** Buttons use 6-8px radius. Pills are reserved for tag/chip components.
- **No glowing shadows, neon outlines, or color halos** on hovers or focus states.
- **No "Trusted by" logo soup** stretched across landing pages.
- **No skeuomorphic 3D effects, glossy highlights, or beveled edges.**
- **No spinning loader gifs.** Use skeleton screens.
- **No stock "Build faster, smarter" / "10x your hiring" hype copy.** Write like a respected publication.
- **No carousels with autoplay.** If a carousel is used, it is manually controlled.
- **No tooltips with motion delays under 300ms.** Tooltips appear deliberately.

### 1.3 Color Palette

Use these exact values. Do not introduce new colors.

```css
/* Light theme — default */
--paper:         #FAFAF7;  /* page background, warm off-white */
--surface:       #FFFFFF;  /* card and panel background */
--surface-2:     #F5F5F4;  /* nested surface, table stripes */
--ink:           #0F0F0F;  /* primary text, primary button bg */
--ink-2:         #292524;  /* body text */
--muted:         #78716C;  /* secondary text, helper text */
--muted-2:       #A8A29E;  /* placeholder text */
--border:        #E7E5E4;  /* default border */
--border-subtle: #F0EDE8;  /* subtle dividers */
--border-strong: #D6D3D1;  /* hover/active borders */

/* Accent — used sparingly, only for primary CTAs and key signals */
--accent:        #1E40AF;  /* deep restrained blue */
--accent-hover:  #1E3A8A;
--accent-soft:   #DBEAFE;  /* very light blue, for badge bg only */
--accent-ink:    #1E3A8A;  /* accent text on light bg */

/* Semantic */
--success:       #166534;
--success-soft:  #DCFCE7;
--warning:       #92400E;
--warning-soft:  #FEF3C7;
--danger:        #991B1B;
--danger-soft:   #FEE2E2;

/* Dark theme — companion (Settings → Theme) */
--paper-dark:    #0C0A09;
--surface-dark:  #1C1917;
--ink-dark:      #FAFAF9;
--muted-dark:    #A8A29E;
--border-dark:   #292524;
--accent-dark:   #60A5FA;
```

**Rules of color use:**
- Pages live on `--paper`. Cards and panels live on `--surface`.
- Only **one** color of CTA per screen: the primary action uses `--ink` background with `--paper` text. Secondary actions are outlined with `--border-strong`.
- `--accent` is used for at most 2-3 elements per screen: a key data highlight, a single primary indicator. Never for backgrounds of large areas.
- Status colors are used only inside small chip components.

### 1.4 Typography

```css
/* Type stack */
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-display: 'Inter', sans-serif;   /* same; optionally 'PP Editorial New' or 'Source Serif 4' for hero only */
--font-mono: 'JetBrains Mono', 'SF Mono', Menlo, monospace;

/* Scale */
text-xs:   12px / 16px;    /* labels, captions */
text-sm:   14px / 20px;    /* secondary UI text */
text-base: 16px / 24px;    /* body — default */
text-lg:   18px / 28px;    /* sub-headings */
text-xl:   20px / 28px;    /* small headings */
text-2xl:  24px / 32px;    /* section headings */
text-3xl:  30px / 36px;    /* page headings */
text-4xl:  36px / 44px;    /* hero secondary */
text-5xl:  48px / 56px;    /* hero (cap here on desktop) */

/* Weights */
400: body
500: UI elements (buttons, labels, nav)
600: emphasis, table headers
700: headings only
```

- Hero headings use `text-5xl` desktop, `text-3xl` mobile, tracking-tight, weight 700.
- Body copy is `text-base` weight 400, line-height 1.6 for prose, 1.5 for UI.
- Never use letter-spacing wider than `tracking-tight (-0.02em)` except on small uppercase labels.

### 1.5 Spacing & Layout

- Spacing scale: multiples of 4px — `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`.
- Container max-width: **1200px**. Inner content prefers 720-840px reading width.
- Section vertical padding: **80px desktop, 48px mobile**.
- Card padding: 24px default; 32px for featured cards.
- Grid gutters: 24px desktop, 16px mobile.

### 1.6 Border Radius

- **4px** — inputs, small buttons, chips
- **8px** — cards, modals, primary buttons
- **12px** — large feature cards, image containers
- **9999px (pill)** — chips, tags, status pills only — never buttons

### 1.7 Borders & Shadows

- Default cards have a **1px solid `--border`** and **no shadow**.
- Hover state on interactive cards: border becomes `--border-strong` and a **subtle shadow** appears: `0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)`.
- Modals, dropdowns, popovers: `0 4px 16px rgba(0,0,0,0.08), 0 16px 48px rgba(0,0,0,0.08)`.
- No glowing shadows. No colored shadows.

### 1.8 Animation Principles

```css
--ease: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);  /* used sparingly for chip-in */
--dur-fast: 150ms;
--dur: 200ms;
--dur-slow: 320ms;
```

**Where motion is allowed:**
- Hover states: 150ms transition on `border-color`, `background`, `color`, `box-shadow`, `transform`.
- Hover scale: at most `scale(1.01)` on cards, `scale(1.02)` on small buttons. Never larger.
- Modal/drawer entrance: 200ms slide + fade.
- Page transitions: 200ms fade-up of 8px.
- Skeleton loaders: 1.5s shimmer or pulse — subtle.
- List items entering: 200ms staggered fade-up of 4px, max 60ms stagger, capped at first 6 items.
- Number counters on metrics: 800ms ease-out count-up.
- Tab indicator slide: 220ms ease.

**Where motion is NOT allowed:**
- No looping background animations.
- No autoplaying ambient motion.
- No parallax scrolling.
- No mouse-tracked elements (cursor followers, magnetic buttons).
- No bouncy spring physics on common UI.

Use **Framer Motion** for React if needed, but most interactions should be CSS transitions.

### 1.9 Component Library Base

Use **shadcn/ui** with **Tailwind CSS** as the foundation. Customize the shadcn defaults to match the palette above. Do not pull in additional UI kits.

For icons, use **Lucide React** at default stroke width 1.75 and size 16px (in UI) or 20px (in primary actions). No filled icons. No emoji as icons.

### 1.10 Reusable Components (build once, reuse everywhere)

These should be implemented in Module 1 and reused across every other module:

- `<Button variant="primary | secondary | ghost | danger" size="sm | md | lg">`
- `<Card>` with `<Card.Header>`, `<Card.Body>`, `<Card.Footer>`
- `<Input>`, `<Textarea>`, `<Select>`, `<Checkbox>`, `<Radio>`, `<Switch>`
- `<Badge variant="default | accent | success | warning | danger">`
- `<Chip>` (pill-shaped, for tags and filters)
- `<Avatar>` (circle, sizes sm/md/lg, with initial fallback)
- `<Tooltip>`
- `<Dialog>` and `<Drawer>`
- `<Tabs>` with underline indicator (no rounded background pills)
- `<Toast>` (corner notifications)
- `<Skeleton>`
- `<EmptyState>` with icon, headline, description, and one CTA
- `<PageHeader>` with title, description, optional actions row
- `<DataTable>` with sortable columns, sticky header, zebra rows on `--surface-2`
- `<Progress>` (linear, 4px tall, `--ink` fill on `--surface-2` track)

### 1.11 Voice & Microcopy

- Direct, plain, no jargon, no enthusiasm-by-default. Write like a calm professional, not a peppy marketing intern.
- Buttons are verbs, not slogans. "Save changes", "Submit application", "Browse jobs" — not "Let's go!" or "Apply now! 🚀".
- Empty states explain what the user can do, not how the feature feels. "No applications yet. Browse open roles to get started." — not "Your journey starts here!"
- Error messages name the problem and how to fix it. "We couldn't reach the server. Check your connection and try again." — not "Oops! Something went wrong."

### 1.12 Accessibility (mandatory, not optional)

- All interactive elements have a visible 2px focus ring in `--ink` (offset 2px).
- Contrast ratios meet WCAG 2.1 AA: 4.5:1 for body text, 3:1 for large text.
- All form inputs have visible labels (no placeholder-as-label).
- Modal traps focus, returns focus on close, closeable via `Esc`.
- Keyboard navigation works on every interactive element.
- Skip-to-content link on every page.

---

## Part 2 — Module Prompts

Each prompt below is self-contained. Paste **Part 1** above it before sending to your coding tool.

---

## Module 1 — Design System & Component Library

**Goal:** Set up the project foundation and build the reusable components defined in Part 1 §1.10. No business features yet — only the design system.

**Prompt:**

> Set up a new project with **Next.js 15 (App Router), TypeScript, Tailwind CSS, and shadcn/ui**. Configure the project as follows:
>
> 1. Install dependencies: `next`, `react`, `typescript`, `tailwindcss`, `lucide-react`, `framer-motion`, `clsx`, `tailwind-merge`, `class-variance-authority`. Initialize shadcn/ui with the New York style.
>
> 2. In `tailwind.config.ts`, override the default theme with the CSS variables from §1.3, the type scale from §1.4, and the spacing scale from §1.5. Configure `darkMode: 'class'`.
>
> 3. In `app/globals.css`, define all CSS custom properties from §1.3 (both light and dark), the font imports for Inter and JetBrains Mono via `next/font`, and base resets. Apply `font-feature-settings: 'cv11', 'ss01'` to Inter.
>
> 4. Build every component listed in §1.10. Each component must:
>    - Use the CSS variables, never hard-coded colors.
>    - Have proper TypeScript types.
>    - Include all variants and sizes specified.
>    - Have a visible focus ring per §1.12.
>    - Follow the animation rules in §1.8.
>
> 5. Create a `app/_design/page.tsx` route that renders every component on a single page, organized by category (typography, buttons, forms, cards, feedback, navigation). This page is the visual contract — it must demonstrate every variant.
>
> 6. Test the design page in both light and dark themes via a theme toggle in the corner.
>
> **Constraints (re-read Part 1 §1.2):** no gradients, no glass, no emoji in component labels, no fully-rounded buttons, no glowing shadows, no neon. The visual reference is Linear's settings panel, not a SaaS landing page.

---

## Module 2 — Landing / Marketing Page

**Goal:** A confident, content-first marketing site that converts serious job seekers and employers without resorting to hype.

**Prompt:**

> Build the public marketing site for **TalentBridge** at `/` using the design system from Module 1. The site has five sections and a sticky top navigation.
>
> **Top navigation:**
> - Logo (text wordmark "TalentBridge" in `--ink`, weight 600), nav links (Product, Career Guide, For Employers, Pricing, About), and a `Sign in` ghost button + `Get started` primary button on the right.
> - Sticky, 64px tall, background `--paper` with a 1px bottom border that fades in only after scrolling 32px down.
> - On scroll past 32px, add a subtle backdrop blur (`backdrop-blur: 8px`) and increase opacity to 95%. No glass effect — this is a flat opaque nav.
>
> **Section 1 — Hero (above the fold):**
> - Headline (max 12 words, `text-5xl`, weight 700, `tracking-tight`): "A career platform built for the people doing the job search."
> - Sub-headline (`text-lg`, `--muted`, max 2 lines): "Intelligent matching. Real career guidance. Transparent hiring. No ghosting."
> - Two buttons side by side: `Browse jobs` (primary) and `For employers` (secondary outlined).
> - Below the buttons, a small row of three numeric proof points: "12% — application-to-interview rate", "85% — verified employer response rate", "5 — average days to first interview". Each with the number in `text-3xl` weight 700 and label in `--muted` `text-sm`.
> - **No hero image.** The page is text-first. Above the headline, place a small uppercase label "Now in private beta" in `--muted` `text-xs` `tracking-widest` with a single subtle dot indicator (a 6px `--success` circle).
> - 96px top padding, 80px bottom.
>
> **Section 2 — The Problem (editorial copy block):**
> - Section eyebrow label: "WHY THIS EXISTS" in `--muted` `text-xs uppercase tracking-widest`.
> - Headline: "Hiring is broken on both sides."
> - Two-column layout (desktop): left column is a paragraph of body copy explaining the candidate experience today; right column explains the employer experience today.
> - At the bottom of the section, three statistic cards on a row: "112% increase in ghosting since 2020 (Glassdoor)", "3 in 5 candidates report encountering fake listings (Greenhouse 2024)", "3-13% response rate on LinkedIn applications (industry data)". Each card has the statistic in `text-2xl` and the source in `--muted` `text-sm`.
>
> **Section 3 — How TalentBridge Solves It (Four Pillars):**
> - Four-column grid on desktop, single column on mobile.
> - Each pillar is a card with: a small Lucide icon (24px stroke 1.75 in `--ink`), a heading (`text-lg` weight 600), and a short description (`text-base` `--ink-2`, 2-3 lines).
> - Pillars: 1) Intelligent two-way matching. 2) Career guidance, built in. 3) Transparent accountability. 4) Standout features that respect your time.
> - On hover, the card border becomes `--border-strong` and a subtle shadow appears. No scale, no glow.
>
> **Section 4 — Built Different (Feature Comparison Strip):**
> - A horizontally scrollable feature strip showing six standout features as cards. Each card 280px wide, with a small chip label (e.g., "Accountability"), a short title (e.g., "Karma & Response Scores"), and a one-line description.
> - Scroll is controlled by left/right buttons — no autoplay, no infinite scroll.
>
> **Section 5 — Final CTA (split layout):**
> - Two-column section: left side asks "Looking for a role?" with a primary button. Right side asks "Hiring?" with a primary button.
> - The two sides are separated by a vertical 1px `--border` line on desktop; stacked with a horizontal divider on mobile.
> - Background of the section is `--surface-2` to break visual rhythm.
>
> **Footer:**
> - Five-column layout: brand + tagline + small social icons (X, LinkedIn, GitHub), Product links, Resources links, Company links, Legal links.
> - Background `--surface-2`, 1px top border, 64px vertical padding.
> - Copyright line at the bottom centered in `--muted` `text-xs`.
>
> **Interactions and animation:**
> - On initial page load, the hero text fades up 8px over 200ms with a 40ms stagger between the eyebrow, headline, sub-headline, and CTAs. Nothing else animates on load.
> - Sections enter when scrolled into view: opacity 0 → 1 over 240ms, no movement. Use IntersectionObserver, not Framer Motion.
> - Card hovers per §1.8.
> - Pillar icons rotate **6 degrees only** on hover over 200ms — subtle, not playful.
>
> **Strict constraints:**
> - No gradient hero background. No floating product screenshot at an angle with a shadow.
> - No "Trusted by" logo strip.
> - No testimonial carousels.
> - No animated counters on the hero proof points — they appear at their final value.
> - All copy must read like a serious publication, not marketing material.

---

## Module 3 — Authentication (Sign Up, Sign In, OAuth, 2FA)

**Goal:** A clean, trustworthy authentication flow split-screen.

**Prompt:**

> Build the authentication flows at `/signin`, `/signup`, `/forgot-password`, `/verify-email`, and `/verify-2fa`. Use the design system from Module 1.
>
> **Layout (all auth screens):**
> - Two-column split. Left column (60%) is the form. Right column (40%) is an editorial sidebar with background `--surface-2`.
> - Left column: centered form in a max-width 400px container, vertically centered.
> - Right column: a single, slowly rotating quote (manually controlled via a small "Previous / Next" pair at the bottom) — three quotes from real-sounding career experts. Above the quote, an attribution. Below, three small dots (no auto-rotation, no shadows). Background is flat `--surface-2`, no image.
> - On mobile: stack with the editorial sidebar collapsed.
>
> **Top bar:**
> - 56px tall, contains logo on the left and a "Back to home" ghost text link on the right.
>
> **Sign up flow (`/signup`):**
> - Heading: "Create your account" (`text-2xl` weight 700).
> - Sub-text: "Free for job seekers, always." (`--muted` `text-sm`).
> - Buttons row: continue with Google, continue with LinkedIn, continue with Apple. Each is a full-width outlined button with the brand mark on the left, label centered. Buttons stack with 8px gap. **No gradient on the Google button. Use the standard Google G mark on a white background.**
> - "OR" divider: horizontal 1px line with the word "or" centered in `--paper` background and `--muted` text.
> - Email input, password input (with show/hide toggle), and a single role chooser (segmented control: "Job Seeker | Employer"). The segmented control is a Tabs pattern, not toggle buttons.
> - Primary button "Create account" — full width.
> - Below the button: "Already have an account? Sign in" (text link in `--accent`).
> - Footer micro-copy: "By creating an account, you agree to our Terms and Privacy Policy."
>
> **Sign in flow (`/signin`):**
> - Heading: "Welcome back."
> - Same OAuth row, OR divider, then email and password fields, "Forgot password?" link aligned right of the password label.
> - Optional "Remember this device" checkbox.
> - Primary button "Sign in".
>
> **Forgot password (`/forgot-password`):**
> - Heading: "Reset your password."
> - Body: "Enter your account email. We'll send you a link to set a new password."
> - Email input + primary button "Send reset link".
> - On success, the form is replaced (no page navigation) by a confirmation block with a small `--success` chip and the text "Check your inbox" and a "Back to sign in" link.
>
> **Verify email (`/verify-email`):**
> - Shown after sign-up. A vertically centered card with a small Lucide `MailCheck` icon, the user's email address in `--ink` weight 600, and a body line "We sent a verification link to this address. Click the link to continue."
> - Two ghost buttons: "Resend email" and "Use a different email".
>
> **Verify 2FA (`/verify-2fa`):**
> - 6-segment OTP input, each box 48×56px, with focus auto-advancing to the next box on input and auto-submitting on the 6th digit.
> - Below: "Didn't get a code? Resend (60s)" — disabled and counting down for the first 60 seconds.
>
> **Interactions:**
> - Inputs show validation errors only on blur or submit — never on every keystroke.
> - On error, the input border becomes `--danger` with a 16px helper text in `--danger` below.
> - The primary button shows a small inline spinner (16px) replacing the label on submission. The button is disabled while loading. Spinner is the only place a spinner is acceptable.
> - OAuth buttons show the same inline-spinner pattern when clicked.
> - On successful sign-in, fade-out the form (160ms) before navigating.
>
> **Strict constraints:**
> - No marketing illustration on the right sidebar. It's a quote, period.
> - No animated checkmark on success — just a static `--success` chip and clear text.
> - No "Welcome!" celebrations.

---

## Module 4 — Job Seeker Onboarding Flow

**Goal:** A multi-step onboarding that captures enough profile data to power AI matching, without feeling like a tax form.

**Prompt:**

> Build the job seeker onboarding flow at `/onboarding` as a 6-step wizard. Use the design system from Module 1.
>
> **Layout:**
> - Full-screen, single-column, centered content with max-width 640px.
> - Top: a thin (4px) horizontal progress bar across the full viewport width that animates as the user moves between steps. The bar is `--surface-2` track with `--ink` fill.
> - Below the progress bar: "Step N of 6" in `--muted` `text-xs uppercase tracking-widest`, then the step heading in `text-2xl` weight 700, then a `--muted` `text-base` description.
> - Body: the step's form fields.
> - Bottom row: "Back" ghost button on the left, "Continue" primary button on the right. The Continue button is disabled until the step's required fields are valid.
>
> **Step 1 — Career Goals:**
> - Single question: "What are you looking for right now?"
> - Choose multiple from chip-style toggles: "A new job", "A career change", "First job out of school", "Returning to work after a break", "Just exploring".
> - Chips are not rounded pills — they are rounded-md, 1px border, padded 8/14, hover deepens border, selected state fills with `--ink` background and `--paper` text.
>
> **Step 2 — Identity Basics:**
> - Full name (single input, not first/last split).
> - Headline (`text-base`, helper text: "One line — how you'd introduce yourself professionally.")
> - Location (autocomplete-style input).
> - Phone (optional, helper "We only use this for important account messages.")
>
> **Step 3 — Skills:**
> - A skills input with autocomplete (mock the autocomplete with a curated list of 200 skills).
> - Selected skills appear as chips below the input, with an `x` to remove. Max 20 skills.
> - Below the chips: "Add at least 5 skills to get accurate matches." This counter updates live in `--muted` `text-sm`, turning `--success` when count ≥ 5.
>
> **Step 4 — Experience:**
> - "Tell us about your most recent role" (optional skip link in `--muted`).
> - Company name, role title, start date, end date (with "I currently work here" checkbox that disables end date).
> - One short paragraph "What you did" textarea (4 rows).
> - A small `+ Add another role` ghost button at the bottom adds another collapsed block above. Each added block can be expanded/collapsed via a chevron.
>
> **Step 5 — Preferences:**
> - Salary expectation: a single number input with currency selector. Below the input, a helper: "We never show this to employers without your permission."
> - Work style: segmented control "Remote | Hybrid | On-site | Open to any".
> - Job types: chip toggles "Full-time", "Contract", "Part-time", "Freelance", "Internship".
> - Stealth mode toggle (Switch component): "Hide my profile from my current employer." When enabled, a chip "Stealth mode active" appears below in `--muted` `text-xs`.
>
> **Step 6 — Review & Finish:**
> - A read-only summary of all answers grouped by step, each group with an "Edit" ghost link that jumps back to that step.
> - Bottom: "Create my profile" primary button.
>
> **Interactions:**
> - Step transitions: the current step content fades out 160ms then the new step content fades in with an 8px up-shift over 200ms. No horizontal slides.
> - The progress bar fill animates over 320ms when steps change.
> - On the final step, "Create my profile" shows the inline spinner pattern, then on success navigates to the dashboard with a 240ms fade-out.
> - Browser back/forward buttons work correctly between steps.
>
> **Strict constraints:**
> - No confetti on the final step. No emoji in headings.
> - No left/right arrow swipe motion.
> - No optional fields disguised as required fields.

---

## Module 5 — Job Seeker Dashboard

**Goal:** A calm, scannable home base showing application status, AI-matched jobs, and next actions.

**Prompt:**

> Build the job seeker dashboard at `/dashboard`. Use the design system from Module 1.
>
> **Persistent layout (used in all job-seeker authenticated routes):**
> - Left sidebar (240px wide on desktop, collapsible to 64px icon-only): logo at top, nav items below.
>   - Nav items: Dashboard, Jobs, Applications, Profile, Coach, Messages, Settings.
>   - Active item has a 2px left border in `--ink` and `--ink` text. Inactive items have `--muted` text.
>   - At the bottom of the sidebar, the user's avatar + name + a small chevron opening a popover menu (Profile, Stealth Mode toggle, Sign out).
> - Top bar (56px): page title on the left, a global search input in the center (placeholder "Search jobs, companies, skills"), notification bell + avatar on the right.
> - Main content area: `--paper` background, max-width 1200px, 32px padding.
> - On mobile: sidebar becomes a slide-in drawer triggered from a hamburger in the top bar.
>
> **Dashboard content layout (two-column on desktop, single column on mobile):**
>
> **Left column (main, 65%):**
>
> 1. **Greeting strip:** "Good morning, [First name]." in `text-2xl` weight 700, no exclamation, no emoji. Below: a one-line summary "You have **3 applications** in progress and **12 new matches** today." with the bold numbers in `--ink` and the rest in `--muted`.
>
> 2. **Active applications card:**
>    - Card with title "Active applications" and a "View all" link aligned right.
>    - Lists 3 applications. Each row: company logo (32px square, 4px radius), role title, company name, current stage as a small chip ("Applied", "Reviewing", "Interview scheduled"), and a chevron to navigate.
>    - Stage chips are colored: Applied = neutral, Reviewing = `--warning-soft` bg with `--warning` text, Interview = `--accent-soft` with `--accent-ink`, Offer = `--success-soft` with `--success`.
>    - Hover on a row: row background becomes `--surface-2`. No outline.
>
> 3. **Matched jobs card:**
>    - Card with title "Matches for you" and tab strip: "Best matches | New today | Saved". The tab strip uses an underline indicator, not a pill background.
>    - Below the tabs: a vertical list of 5 job cards. Each card spans full width and contains: company logo, role title (`text-base` weight 600), company name (`--muted`), salary range, location/remote chip, work type chip, and **a match score on the right** (a 48px circular ring chart from 0-100% with the number in the center; ring color is `--ink` for the filled arc, `--border-subtle` for the track). Below the title row: 3 skill chips of the top matched skills.
>    - Hover on a card: border becomes `--border-strong`, subtle shadow appears, and a small `Save` icon-button appears in the top right of the card with a 200ms fade-in.
>    - Click anywhere in the card to navigate to the job detail page.
>
> **Right column (sidebar widgets, 35%):**
>
> 1. **Profile completeness card:**
>    - Title "Your profile is 78% complete."
>    - Below: a 4px Progress bar.
>    - Below that: 3 small action rows with checkbox-style icons (filled = done, outline = todo) showing remaining tasks: "Add a video pitch", "Take a skill assessment", "Add a second work experience". Each row is clickable and navigates to the relevant section.
>
> 2. **Coach widget:**
>    - Title "Career Coach" with a small `Sparkles` icon.
>    - One suggestion card: "Tomorrow's interview at [Company]? Run a 15-minute mock interview." with a primary button "Start session".
>    - Below, two ghost links: "Resume review", "Salary negotiation prep".
>
> 3. **Today's learning card:**
>    - Title "Today's micro-lesson — 5 min".
>    - A short lesson title and "Read now" primary text link.
>
> **Animations:**
> - On page load, the cards in the left column fade up 4px with a 60ms stagger over 200ms each, capped at the first 3 cards.
> - The match score circular rings animate from 0 to their value over 800ms ease-out on first paint only — never again on subsequent renders.
> - Tab switches on the matched jobs card slide the underline indicator 220ms.
> - All hover states per §1.8.
>
> **Strict constraints:**
> - No big illustrations or hero-style banners.
> - No "Welcome!" balloons or onboarding tooltips on this page (they belong in their own dedicated tour, not in the persistent UI).
> - No motivational quotes.
> - Numbers in the greeting strip and elsewhere render at their final value — no animated count-ups.

---

## Module 6 — Job Search & Discovery Page

**Goal:** A fast, filter-heavy job search that surfaces match quality first.

**Prompt:**

> Build the job search page at `/jobs`. Use the design system from Module 1 and the persistent sidebar+topbar layout from Module 5.
>
> **Layout:**
> - Page title "Jobs" with sub-text "Showing matches based on your profile. Edit preferences in Settings."
> - Two-column content: left column is a sticky filter panel (260px). Right column is the results list.
> - On mobile: filters collapse into a `Filters` button that opens a slide-up drawer.
>
> **Filter panel (sticky, scrolls independently):**
> - Search input at top with magnifying glass icon: "Search by title, company, or keyword".
> - Filter sections, each collapsible:
>   - **Location** — input with autocomplete + "Remote only" checkbox.
>   - **Work type** — chip group (multi-select): "Full-time", "Contract", "Part-time", "Freelance", "Internship".
>   - **Experience level** — chip group: "Entry", "Mid", "Senior", "Lead", "Executive".
>   - **Salary** — dual-handle range slider with currency selector and live numeric display.
>   - **Posted within** — radio group: "Today", "Last 3 days", "Last week", "Anytime".
>   - **Skills** — autocomplete chip selector.
>   - **Match score** — slider, 50-100% minimum.
> - At the bottom: a "Reset filters" ghost text link.
>
> **Results panel:**
> - Sort dropdown on the top right: "Best match", "Newest", "Highest salary", "Most applied".
> - Result count and active filters as removable chips below the sort.
> - Vertical list of job cards. Each card is 80-100px tall, full width.
>   - Left: 40px company logo (4px radius, fallback initial).
>   - Middle: role title (`text-base` weight 600), company name (`--muted`), then a row of small metadata: location, salary range, work type, posted date — each separated by a 4px middle-dot.
>   - Right: a 56px circular match ring with the % in the center, plus a small `Save` icon-button at the very top right corner of the card that becomes visible on hover.
> - 1px `--border` between cards (no separate card containers — they form a list with shared dividers).
> - Hover: the entire row background changes to `--surface-2`. No card lift, no shadow — this is a list, not floating cards.
>
> **Pagination:**
> - Infinite scroll with a "Load more" button at the bottom (not auto-trigger). The button shows the inline spinner on click.
>
> **Empty / no-results state:**
> - A centered `EmptyState` component with a small Lucide `SearchX` icon, headline "No matches with these filters.", body "Try removing a filter or broadening your salary range.", and a `Reset filters` primary button.
>
> **Skill-match badges (on each card):**
> - If a job has a "Required skill you have" match, show a small chip below the role title: "5/7 required skills match".
>
> **Interactions:**
> - Filter changes update the results live (debounced 250ms).
> - When a filter is applied, the active filters row at the top of the results animates the new chip in over 180ms (fade + 4px slide-down).
> - Skeleton loaders for the result list: 6 skeleton cards with shimmer animation per §1.8.
>
> **Strict constraints:**
> - No "Featured employer" billboard at the top of the results.
> - No map view sidebar (cluttered and rarely used by serious job seekers — defer to a future module).
> - No sponsored / boosted job cards visually different from the rest (per the platform's accountability principle).

---

## Module 7 — Job Detail & Application Page

**Goal:** A focused, scrollable job detail page with a sticky application sidebar.

**Prompt:**

> Build the job detail page at `/jobs/[slug]`. Use the design system from Module 1.
>
> **Layout:**
> - Two-column on desktop. Left column (65%) is the scrolling content. Right column (35%) is a sticky sidebar.
> - On mobile: sidebar moves to the top and becomes a fixed bottom bar with primary action only.
>
> **Header (full-width above both columns):**
> - 40px back chevron + "Back to jobs" ghost link.
> - Company logo (56px square), company name (`text-sm` `--muted`).
> - Role title (`text-3xl` weight 700, tracking-tight).
> - Meta row: location, work type, salary range, posted date — each in `--muted` separated by middle dots.
> - Below the meta row: a 56px circular match score + a one-line interpretation ("Strong match. You meet 7 of 8 required skills.").
> - Two action buttons in the header (right-aligned on desktop): `Save` (ghost with bookmark icon) and `Apply` (primary).
>
> **Left column content (sections, each separated by 32px and a thin `--border-subtle` line):**
>
> 1. **About this role** — long-form description with proper headings inside (use ProseMirror-friendly styles: `text-base` body, `text-lg` weight 600 for sub-headings, lists with proper indentation).
> 2. **Required skills** — a grid of skill chips. Each chip with a checkmark icon if the user has the skill, no icon if they don't.
> 3. **About the company** — 3-line description, logo, link to the full company page.
> 4. **Day in the life** (if available) — embed up to 2 short employee video testimonials. Each video plays muted on first frame with a play button overlay. Click expands to a modal player.
> 5. **Career trajectory** — a small horizontal flow showing typical paths from this role (e.g., "Software Engineer → Senior Engineer → Tech Lead → Engineering Manager"). 3 nodes with arrows, each clickable to that role's typical jobs. Data is mocked.
>
> **Right sidebar (sticky):**
>
> 1. **Apply card:**
>    - "Apply for this role"
>    - Primary button "Submit application" (full width).
>    - Secondary ghost button "Save for later".
>    - Below the buttons, 3 micro-stats: "Posted [date]", "[N] applicants so far", "Typically responds in [N] days".
>
> 2. **Employer accountability card:**
>    - Title "Employer Response Score" with a small info icon (tooltip explains the metric).
>    - A large number, e.g., "82" in `text-3xl` weight 700, followed by "/ 100" in `--muted` `text-base`.
>    - Below: "Top 25% of employers." in `--muted` `text-sm`.
>    - A small horizontal bar showing percentile.
>
> 3. **Similar roles card:**
>    - Title "Similar roles you might like".
>    - Three compact job links with title, company, and salary.
>
> **Apply flow modal (opens on clicking Apply):**
> - A side drawer slides in from the right, 480px wide on desktop, full-screen on mobile.
> - Two tabs at the top: "Quick apply | Custom apply".
> - **Quick apply**: shows the user's master resume preview, a single "Submit" button.
> - **Custom apply**: tailored cover letter textarea (with a "Generate with AI" ghost button that pre-fills using mock generation, 800ms inline spinner before population), and a "Record video pitch" button that opens an embedded video recorder (mock the recorder UI — webcam preview rectangle, large red record button, 60-second countdown).
> - On submit, the drawer shows a success view: a small `--success` chip "Application submitted", a paragraph confirming, a match analysis summary block ("Your strongest matches with this role: ..." — 3 bullet points), and a primary button "View application status" + ghost "Continue browsing".
>
> **Animations:**
> - The drawer slides in over 240ms with ease-out.
> - The match score ring animates on first paint only.
> - Section transitions on scroll: a small 2px ink bar appears next to each section heading when it enters the viewport (subtle).
>
> **Strict constraints:**
> - No video autoplay (even muted).
> - No "Apply" pulse animation. The button is calm.
> - No urgency banners ("Only 3 spots left!"). This is not an e-commerce checkout.

---

## Module 8 — Application Tracker

**Goal:** A clear, scannable Kanban + list view of all the user's applications.

**Prompt:**

> Build the application tracker at `/applications`. Use the design system from Module 1.
>
> **Layout:**
> - Page header "Applications" with sub-text "Track every role you've applied to and what's next."
> - View toggle in the top right: `List | Board`. Segmented control, persists choice in localStorage.
> - Filter strip below the header: a row of chips representing filter dimensions — "All stages", "This week", "Stalled" (more than 7 days no movement), "Offers".
>
> **Board view (default):**
> - 5 columns: Applied | Reviewing | Interview | Offer | Closed.
> - Each column has a sticky header with the stage name and count (e.g., "Reviewing — 4").
> - Cards are draggable between columns (use `dnd-kit`). Drag preview is the card itself at 95% opacity, no rotation.
> - Each card: company logo (24px), role title (text-sm weight 600), company name (`--muted` `text-xs`), days in stage chip (e.g., "3 days"), and a small avatar or initials of the contact person if known.
> - "Closed" cards appear faded (`opacity: 0.6`).
> - Column background is `--surface-2`, cards are `--surface` with 1px border.
> - When a card has been in a stage > 7 days, a small `--warning` dot appears in the top right corner of the card.
>
> **List view:**
> - Standard data table with columns: Company, Role, Stage, Last Activity, Days in Stage, Actions.
> - Sortable by every column.
> - Stage column uses the same chip color scheme as Module 5.
> - Row actions menu (three-dot icon): "View details", "Add note", "Withdraw application", "Mark as ghosted".
>
> **Detail drawer (opens on clicking a card or row):**
> - Slides in from the right, 520px wide.
> - Top: company logo, role title, current stage chip.
> - Tab strip: "Overview | Timeline | Notes | Documents".
> - **Overview**: applied date, recruiter contact info if shared, expected response date (calculated from employer's average response time), next step suggestion from AI.
> - **Timeline**: a vertical timeline of events. Each event has a node (8px circle in `--ink`), a connecting line `--border`, a date in `--muted` `text-xs`, a title, and a small body. Events include: application submitted, recruiter viewed (if available), stage changes, messages exchanged.
> - **Notes**: a textarea-style note pad. The user can write private notes. Auto-saves with a "Saved" `--success` chip that appears for 1 second after a 500ms idle.
> - **Documents**: links to the resume version used and the cover letter submitted for this application.
>
> **Ghosting flow:**
> - If the user marks an application as ghosted (more than 14 days no employer movement after a final-round stage), a confirmation dialog appears: "We'll boost your profile to other employers for 2 weeks. Continue?". On confirm, a `--success` toast confirms the boost.
>
> **Animations:**
> - Dragging cards in the board uses a 180ms ease-out drop animation.
> - Stage chip changes pulse once over 320ms (slight scale 1.0 → 1.05 → 1.0).
> - Detail drawer slides in over 240ms.
>
> **Strict constraints:**
> - No celebrations on stage advancement (no confetti for "Interview" — calm professionalism).
> - No streak metrics ("You've applied to 5 jobs this week! 🔥").
> - The "Mark as ghosted" feature must require deliberate user action — never automatic.

---

## Module 9 — Profile & Resume Builder

**Goal:** The user's master profile, which also serves as their living resume.

**Prompt:**

> Build the profile page at `/profile`. Use the design system from Module 1.
>
> **Layout:**
> - Two-column on desktop. Left column (35%) is the profile summary card (sticky). Right column (65%) is the editable content area.
>
> **Left column — Profile summary card:**
> - Avatar (96px), name, headline, location.
> - Profile visibility chip: "Public" / "Recruiters only" / "Hidden" with a small icon.
> - A subtle Stealth Mode chip with a tooltip if active.
> - Three action buttons stacked: `View as recruiter` (ghost), `Download as PDF` (ghost), `Edit profile` (primary).
> - A profile completeness mini-card below: percent + bar + 3 next actions.
>
> **Right column — Sections (each is an inline-editable block):**
>
> 1. **About** — a multiline text field, max 600 characters. Edit by clicking anywhere in the block, which transforms it into an editor with Save/Cancel buttons at the bottom right of the block.
> 2. **Experience** — a vertical list of experience cards. Each card: company logo + role title + company + dates + description. A "+ Add experience" ghost button at the bottom. Each card has an edit icon button on hover (top right).
> 3. **Education** — same pattern as Experience.
> 4. **Skills** — chips. An "Add skill" inline input at the end. Verified skills (from assessments) have a small `BadgeCheck` icon in `--success` next to the chip text.
> 5. **Languages** — chips with proficiency level (Native / Fluent / Conversational / Basic).
> 6. **Portfolio** — a grid of project tiles (image + title + role + link). Empty state encourages adding work.
> 7. **Video pitch** — if recorded, show a video card with a play overlay. If not, show an EmptyState with "Record a 60-second intro" CTA.
> 8. **Certifications** — list of cert cards with issuer logos.
>
> **Inline editing pattern (used in every block):**
> - Clicking a block transforms it from display mode to edit mode with the content as form fields.
> - Two buttons appear in the bottom right of the block: `Cancel` (ghost) and `Save` (primary).
> - The block highlights with a 1px `--ink` border on the left during edit.
> - Pressing `Esc` cancels. Pressing `Cmd/Ctrl + S` saves.
> - On save, the block animates back to display mode (200ms fade), and a `Saved` `--success` chip appears in the top-right of the block for 1.5 seconds.
>
> **Resume download:**
> - Clicking "Download as PDF" opens a side drawer with a live preview of the resume PDF on the right and template/style options on the left.
> - 4 template options as thumbnails: "Classic", "Modern", "Compact", "Editorial". Each thumbnail is a 1:1.4 ratio document mini-preview. Selected has a 2px `--ink` border.
> - Color choice: `--ink`, neutral grey, accent blue, dark green. Each is a small circle.
> - Two ghost toggles: "Include photo", "Include match scores".
> - Primary button: "Download PDF".
>
> **Animations:**
> - Block edit transitions: 200ms fade + 4px shift between display and edit modes.
> - Saved chip: appears with 200ms fade-up, holds 1.5s, fades out 200ms.
> - Resume template selection: thumbnail border transitions over 150ms.
>
> **Strict constraints:**
> - No drag-and-drop reordering of sections (section order is fixed for consistency in PDF export).
> - The profile is a working document, not a brag sheet — no "Achievement of the year" callouts.

---

## Module 10 — AI Career Coach Interface

**Goal:** A focused chat-style interface for the AI coach, plus dedicated views for mock interviews, resume reviews, and salary prep.

**Prompt:**

> Build the AI Career Coach at `/coach`. Use the design system from Module 1.
>
> **Top-level layout:**
> - Inside the persistent sidebar+topbar layout, the coach has its own sub-navigation as a horizontal tab strip at the top of the page content: `Chat | Mock interview | Resume review | Salary prep | Skills gap | History`.
> - The Coach page is content-dense; reduce main padding to 24px.
>
> **Chat tab (default):**
> - Two-column layout. Left column (220px) is a list of past conversations with a "+ New conversation" button at the top. Right column is the active conversation.
> - Conversation list items: title, last message preview (truncated), and date. Active conversation has a 2px left border in `--ink`.
> - Chat panel:
>   - Header: "Career Coach" + a small subtitle "AI assistant, not a human expert. Sessions are private to you."
>   - Message list: alternating user and assistant messages. User messages are right-aligned in a `--surface-2` rounded-md (8px) bubble. Assistant messages are left-aligned, no bubble — they sit on the page background with a small avatar circle on the left.
>   - Message metadata (timestamp) appears in `--muted` `text-xs` on hover only.
>   - Input area at the bottom: a textarea that auto-grows up to 5 lines, with a primary send button on the right. Above the textarea, a row of small "Try a prompt" chips: "Review my profile", "Help me prep for an interview tomorrow", "Should I negotiate this offer?".
>   - Message streaming: the assistant message appears character-by-character at a steady speed (no character-by-character with random delays — use a smooth 32 char-per-second stream).
>
> **Mock interview tab:**
> - Setup screen first: select role type ("Software Engineer", "Product Manager", etc.), interview style ("Behavioral", "Technical screen", "System design"), and duration (15, 30, 45 min).
> - During interview:
>   - A timer at the top right.
>   - The current question displayed in a large text block (`text-xl` weight 600).
>   - A webcam preview rectangle on the right (if user enables video). Speech-to-text transcribes the user's answer live in a panel below.
>   - "Next question" primary button + "Skip" ghost button.
> - Post-interview report:
>   - Overall score (e.g., "78 / 100") in `text-3xl`.
>   - Three sub-scores in horizontal bars: Content, Clarity, Confidence.
>   - Per-question feedback list, expandable.
>   - "Run another mock" primary + "Save report" ghost.
>
> **Resume review tab:**
> - Two-column: left is the resume preview rendered from profile data. Right is a list of suggestions.
> - Each suggestion is a card with: a category chip (Clarity, Impact, Length, Keywords, ATS), the suggestion text, and an "Apply" small button that updates the underlying profile field.
> - At the top: overall ATS score (large number) and a one-line summary.
>
> **Salary prep tab:**
> - A guided wizard, similar to onboarding pattern, that collects: role, location, experience, current salary, target salary.
> - On completion: a salary intelligence report — market median, 25/50/75/90 percentiles as a horizontal bar chart, a 3-bullet "How to negotiate" script, and a "Run a negotiation role-play" primary button that opens a mock conversation in the Chat tab pre-loaded with negotiation context.
>
> **Skills gap tab:**
> - "Tell us a role you want" input.
> - On submission: a side-by-side comparison of "Skills you have" (left, chips) vs "Skills typically required" (right, chips). Common skills appear in green chips; gap skills appear in `--warning-soft` background.
> - Below: a recommended learning path of 3-5 cards (mock courses).
>
> **History tab:**
> - List of all past sessions across all coach types with date, type, and summary. Click opens the session.
>
> **Animations:**
> - Tab switches: 220ms underline indicator slide.
> - Message streaming: smooth character-by-character.
> - On chat message send: user message slides up from the input over 200ms.
> - Mock interview question transitions: 280ms fade + slight 8px slide-up.
>
> **Strict constraints:**
> - No "AI is thinking..." with animated dots that bounce. Use a static three-dot pulse (subtle, slow).
> - No sparkle or magic effects on AI responses.
> - Make it explicit that this is AI: a small `--muted` line in the chat header.

---

## Module 11 — Skill Assessments & Badges

**Goal:** A clean assessment interface that respects the user's time and clearly displays earned badges.

**Prompt:**

> Build the skill assessments section at `/skills`. Use the design system from Module 1.
>
> **Index page:**
> - Page title "Skill assessments" with sub-text "Short, expert-built assessments. Pass to earn a verified badge that appears on your profile."
> - Three category filter chips: "All", "Technical", "Business", "Creative", "Languages".
> - A grid of assessment cards (3 columns desktop, 2 tablet, 1 mobile):
>   - Each card has: title (`text-base` weight 600), category chip, estimated time ("12 min"), difficulty (small `Easy / Medium / Hard` chip), and one of three states:
>     - Not started: "Start assessment" outlined button.
>     - In progress: "Continue" primary button with a thin progress strip at the bottom of the card.
>     - Completed: a `BadgeCheck` icon in `--success` plus the score (e.g., "92 / 100"). If passed, a `Verified` chip below.
>   - Hover behavior per design system.
>
> **Assessment-taking screen (`/skills/[slug]/take`):**
> - Full-screen, dedicated layout (no sidebar). Top bar: assessment title on the left, timer on the right, and an "Exit" ghost button (with confirmation dialog).
> - Single question on screen at a time:
>   - Question number ("Question 4 of 20") in `--muted uppercase tracking-widest text-xs`.
>   - Question text (`text-xl` weight 600).
>   - Options (radio for single-answer, checkbox for multi-answer, code editor for technical questions). Use Monaco editor for code (read-only language selector at top of editor).
>   - For each option: a 12px radio/checkbox, the option text, and on hover the entire option row gains `--surface-2` background.
> - Bottom row: "Previous" ghost, "Next" primary. After the last question, "Next" becomes "Submit".
> - On submit, a results screen:
>   - Score in a large circular ring (192px) with the % in the center.
>   - Pass/Fail chip.
>   - "What you got right" and "What to improve" — two side-by-side cards each listing 3-5 bullets.
>   - Primary button "Add badge to my profile" (only if passed) and ghost "Retake in 7 days".
>
> **Profile integration:**
> - Verified badges appear as chips on the user's profile in Module 9, with a small `BadgeCheck` icon and a tooltip showing the score.
>
> **Animations:**
> - Question transitions: 200ms fade + 8px slide.
> - Results ring fills from 0 to score over 800ms ease-out on first paint.
> - Pass chip enters with `--ease-out-back` over 320ms (the only place that easing is used).
>
> **Strict constraints:**
> - No timer with red flashing at the end. The timer simply turns `--warning` color in the last 60 seconds.
> - Failed assessments don't show shaming language — just "Not quite this time" and clear next steps.

---

## Module 12 — Employer Dashboard & Onboarding

**Goal:** The first thing an employer sees after sign-up — a clean operational dashboard for hiring activity.

**Prompt:**

> Build the employer dashboard at `/employer/dashboard`. Use the design system from Module 1.
>
> **Employer onboarding (one-time, before dashboard):**
> - Triggered after sign-up if the company profile isn't complete.
> - 4-step wizard pattern from Module 4:
>   1. Company basics (name, logo upload, industry, size, website).
>   2. Verification (business registration document upload + domain email verification status).
>   3. Brand (culture description, photos, intro video link).
>   4. First job posting (optional skip — but encouraged).
> - On completion, show a "Verified employer" success card with primary button "Go to dashboard".
>
> **Persistent employer layout:**
> - Same sidebar pattern as job seeker (Module 5) but with employer-specific nav: Dashboard, Jobs, Candidates, Pipeline, Messages, Analytics, Company, Team, Billing, Settings.
> - The top bar shows the company name + a Karma badge in the right area (a chip with the current score, clickable to a Karma detail panel).
>
> **Dashboard content:**
>
> 1. **Top stat strip** — a row of 4 metric cards: "Active jobs" (number + delta vs last week), "Open applications" (number + new this week), "Pending reviews" (number), "Median response time" (number + days).
>
> 2. **Pipeline overview** — a horizontal stacked bar showing distribution of candidates across all stages (Applied, Reviewing, Interview, Offer, Closed). Each segment is colored per Module 5's chip color scheme but in their darker base colors. Hover a segment to see the count tooltip.
>
> 3. **Active jobs table** — a DataTable component with columns: Job title, Posted, Applicants, In review, Response score, Actions.
>    - "Response score" is the per-job karma — calculated from how fast this job's hiring team has been responding.
>    - Each row has actions (view candidates, edit job, close job).
>
> 4. **Recent activity feed** — a vertical timeline (similar pattern to Module 8) of events: new applications, stage changes, messages received. Each event has a small icon (avatar of the candidate or system icon for automated events), title, and timestamp.
>
> 5. **Karma callout (right column)** — a card showing the employer's overall Karma score, a 0-100 ring, a breakdown of: Response time, Process completion, Ghosting rate. Below: 1-2 specific suggestions to improve (e.g., "5 candidates have been in 'Reviewing' for >7 days. Move them forward to maintain your score.").
>
> **Mobile:**
> - Reduce to a single column. Stat strip becomes a horizontal scroll. Activity feed and karma stack below.
>
> **Animations:**
> - Stat numbers animate from 0 to value over 800ms on first paint. (Exception to the no-count-up rule because these are key operational metrics; once.)
> - Pipeline bar segments animate width on first paint over 600ms.
> - Tooltips on bar segments: 200ms fade-in.
>
> **Strict constraints:**
> - No "Buy more job slots" upsell banner. Billing is in Billing.
> - No animated GIFs or motivational copy ("Let's find your next great hire! 🌟").
> - The Karma card should always be visible — accountability is a feature, not an afterthought.

---

## Module 13 — Job Posting Flow (AI-Assisted)

**Goal:** A guided job posting flow that pre-fills with AI suggestions and enforces salary transparency.

**Prompt:**

> Build the job posting flow at `/employer/jobs/new`. Use the design system from Module 1.
>
> **Layout:**
> - Single column, max-width 720px, centered.
> - 5-step wizard pattern from Module 4 (progress bar at top + Step N of 5).
>
> **Step 1 — Role basics:**
> - Job title input with autocomplete from a list of common titles.
> - Department (dropdown).
> - Role type (segmented: Full-time, Contract, Part-time, Freelance, Internship).
> - Location (autocomplete) + Remote toggle (No / Hybrid / Fully remote) as segmented control.
>
> **Step 2 — Description:**
> - A rich text editor (TipTap or Lexical) with limited formatting: H2, H3, bold, italic, bullet, numbered, link. No images, no font colors.
> - At the top right of the editor, a `Generate with AI` ghost button. On click, a modal asks for a few inputs (3-5 highlights, must-have skills, nice-to-haves), then generates a draft job description that fills the editor (800ms inline spinner, then character-by-character stream).
> - A separate "Inclusivity check" badge in the editor sidebar that runs live on the text — highlights gendered language, jargon, or aggressive phrasing, with click-to-replace suggestions.
>
> **Step 3 — Required & nice-to-have skills:**
> - Two chip inputs: Required skills (max 8) and Nice-to-have skills (max 8).
> - Each skill has a small "Test this" link that adds a relevant skill assessment to the role (which candidates can take to verify).
>
> **Step 4 — Compensation (mandatory, no skip):**
> - Salary range with currency selector. Two inputs: minimum and maximum. The "Continue" button is disabled until both are filled.
> - Below: equity (optional, percent), bonus (optional, percent), and benefits chip selector (Health, Dental, Retirement, Remote stipend, Learning budget, etc.).
> - A small `--muted` info line at the bottom: "Listings without salary ranges are not allowed on TalentBridge. Transparency improves both response and offer-acceptance rates."
>
> **Step 5 — Review & post:**
> - Read-only summary of the entire posting.
> - Two ghost actions: "Save as draft", "Preview as candidate" (opens the job detail page in a new tab in preview mode).
> - Primary action: "Post job". On click, the inline spinner pattern, then a success screen with a `--success` chip "Job posted" and the live URL + actions: "Share", "View applicants", "Post another role".
>
> **Animations:**
> - AI generation streams the description character-by-character per Module 10's pattern.
> - The inclusivity badge updates with a subtle 200ms color transition when issues are detected.
>
> **Strict constraints:**
> - The salary range cannot be hidden or marked "competitive". This is a platform principle.
> - "Generate with AI" must always end with a clear "Review and edit" message — never auto-post without human review.

---

## Module 14 — Talent Search & ATS / Pipeline

**Goal:** The employer's candidate discovery + applicant pipeline management — the operational core of the platform for employers.

**Prompt:**

> Build the candidate search and pipeline section at `/employer/candidates` and `/employer/pipeline`. Use the design system from Module 1.
>
> **`/employer/candidates` — Talent Search:**
>
> - Layout follows the same filter-left, results-right pattern as Module 6.
> - Filters: keyword search, skills (multi-chip), experience level, location, salary expectation (range), availability (chip: Open now / Open in 30 days / Passive), verified badges (multi-chip), languages, work style.
> - "Blind screening" toggle at the top of the filters: when enabled, all candidate cards hide name, photo, age, and university — show only skills, experience summary, badges. A small `--muted` line explains: "Blind screening reduces bias in initial review. Identity is revealed when you progress a candidate to interview."
> - Result cards (one row per candidate):
>   - Avatar (or grayed-out silhouette in blind mode), name (or "Candidate #1234" in blind mode), current headline, location/work-style chip, top 3 verified skill badges, expected salary, last active.
>   - Match score for the currently selected job (if a job filter is applied).
>   - Action buttons on hover: `Save`, `Message`, `Invite to apply` (if a job is selected).
> - Top right of the page: "Save this search" ghost button — creates a saved search that emails the employer when new candidates match.
>
> **`/employer/pipeline` — ATS Pipeline:**
>
> - Kanban board, same component as Module 8 but reversed perspective (employer-side).
> - Columns: Applied → Screening → Interview 1 → Interview 2 → Offer → Hired (with a separate Closed column for rejections/withdrawn).
> - Candidate cards: avatar, name (or anonymized), current role and company (or "Confidential" if Stealth Mode), match score, days in stage chip.
> - Bulk actions: select multiple cards via shift-click, then a floating action bar appears at the bottom with: "Move to stage", "Message all", "Send rejection".
> - **Mandatory rejection reason**: when an employer moves a candidate to "Closed" via rejection, a modal forces selection from a predefined list (e.g., "Not enough experience with [X]", "Hired another candidate", "Salary expectations didn't match", "Withdrew themselves") + optional 1-line additional note. No free-text-only rejections.
> - Candidate detail drawer (opens from a card):
>   - Tabs: Profile, Application, Notes, Messages, Schedule.
>   - Profile tab is the candidate's full profile in read-only mode.
>   - Application tab is the resume + cover letter + video pitch + match analysis specific to this role.
>   - Notes tab is shared team notes (with author attribution and timestamp).
>   - Schedule tab: integrated interview scheduling with timezone-aware calendar grid.
> - **Team collaboration in candidate notes**: every note shows the author's avatar + name + timestamp. Mentions (`@`) trigger notifications.
>
> **Search-to-pipeline action:**
> - From the talent search, clicking "Invite to apply" on a candidate opens a small modal: select role → confirm. The candidate appears in the pipeline immediately at "Applied" with a chip noting "Sourced".
>
> **Animations:**
> - Same drag-drop animation as Module 8.
> - The bulk action bar slides in from the bottom over 220ms when ≥2 cards are selected.
> - Blind screening toggle: the cards' identifying fields cross-fade over 240ms when toggled.
>
> **Strict constraints:**
> - Rejection without a structured reason is not possible. Enforce at the form level.
> - Bulk rejection still requires per-candidate reason selection — no "Reject 50 candidates with one click".

---

## Module 15 — Messaging Center

**Goal:** Real-time messaging between job seekers and employers/recruiters, with clear context.

**Prompt:**

> Build the messaging center at `/messages`. Use the design system from Module 1.
>
> **Layout:**
> - Three-column desktop: conversation list (280px) | active conversation (flex) | context panel (320px). On tablet, hide the context panel. On mobile, only show one column at a time with navigation.
>
> **Conversation list:**
> - Search input at top.
> - Filter chips: All | Unread | Starred | Archived.
> - List items: avatar (32px), name + company / role title in 2 lines, last message preview (truncated), unread indicator (a small 8px `--accent` dot if unread), timestamp.
> - Active conversation has 2px left border `--ink`.
> - Long-press / right-click on an item opens contextual menu: Mark as read, Star, Archive, Block, Report.
>
> **Active conversation panel:**
> - Top header: avatar + name + small chip showing the related context (e.g., "Re: Senior PM role at Acme").
> - Message list scrolls naturally with the newest messages at the bottom.
> - Messages from "me" are right-aligned with `--surface-2` background, 8px radius, 12-16px padding.
> - Messages from "them" are left-aligned with a small avatar, no bubble, on `--paper`.
> - System messages (e.g., "Sara moved the application to Interview stage") appear centered, in `--muted` `text-xs`, no bubble.
> - Date dividers ("Today", "Yesterday", "Mar 15") appear between messages from different days, centered, with a thin horizontal `--border` line on either side.
> - Input area at the bottom: textarea with file attach icon and a primary send button. Above the input, a small row of quick replies relevant to the conversation context.
>
> **Context panel (right):**
> - Shows the candidate's profile summary if the employer is viewing, or the job posting summary if the candidate is viewing.
> - Quick actions: "Schedule interview", "View full profile", "View job posting".
> - At the bottom: a "Mute notifications for this thread" toggle.
>
> **Empty state:**
> - When no conversations exist: centered `EmptyState` with `MessagesSquare` icon, "No messages yet", body "When recruiters reach out about your applications, you'll see the conversation here."
>
> **Animations:**
> - Incoming messages slide in from the bottom (8px) over 200ms.
> - The "..." typing indicator: 3 dots with a 1.2s loop opacity pulse — subtle, not bouncy.
> - Conversation switch: 160ms fade-out of the old panel, 200ms fade-in of the new.
>
> **Strict constraints:**
> - No read receipts that pressure users.
> - No message reactions (emoji on messages) — this is a professional channel.
> - No GIFs or stickers.
> - No "Online now" green dots — privacy first.

---

## Module 16 — Settings, Privacy & Stealth Mode

**Goal:** A comprehensive settings area with clear privacy controls front and center.

**Prompt:**

> Build the settings area at `/settings/*`. Use the design system from Module 1.
>
> **Layout:**
> - Two-column inside the persistent layout. Left column (220px) is a settings sub-nav. Right column is the active section's content (max-width 720px for readability).
>
> **Sub-nav items:**
> - Account
> - Profile visibility
> - Stealth Mode
> - Notifications
> - Privacy & data
> - Security
> - Billing (job seekers see Premium; employers see Subscription + Invoices)
> - Integrations
> - Appearance
> - Danger zone
>
> **Common pattern across all sections:**
> - Section title at the top (`text-2xl` weight 700) + one-line description.
> - Settings are grouped into cards. Each setting is a row with: label + description on the left, control on the right (Switch, Select, Input, Button).
> - Save behavior: most settings save instantly on change (Switches, Selects) with a small "Saved" `--success` chip that appears for 1.5s in the top-right of the page. Settings that need confirmation use a primary Save button at the bottom of the section.
>
> **Account:**
> - Name, email, phone, language preference (English, Bengali, Hindi, Arabic, Spanish), timezone, country.
>
> **Profile visibility:**
> - Three radio options: "Public — anyone can view", "Recruiters only — only verified employers can view", "Hidden — only people I message can view my profile".
> - Below: granular toggles: "Show my photo in search results", "Show my current company", "Allow recruiter outreach".
>
> **Stealth Mode (its own section because of importance):**
> - Big toggle at the top with label "Stealth Mode: hides my profile from my current employer and its known subsidiaries".
> - When enabled, a settings block reveals:
>   - Current employer field (locked, set from profile).
>   - "Also block these companies" — a chip-input where the user can manually add additional companies (e.g., parent companies, subsidiaries that aren't auto-detected).
>   - "Subsidiaries detected automatically" — a list of detected related companies, each with a remove button.
>   - Below: a `--warning-soft` callout: "Stealth Mode is best-effort. If your current employer has not registered all subsidiary domains, we may not detect them. Add them manually to be safe."
>
> **Notifications:**
> - A table of notification types (rows) × channels (columns: In-app, Email, Push, SMS). Each cell is a Switch.
> - Types: "New job matches", "Application status changes", "Messages", "Interview reminders", "Coaching session reminders", "Weekly digest", "Product updates" (last one only for marketing).
> - At the top: a "Pause all notifications" toggle for a specific duration (1 day, 1 week, until specific date).
>
> **Privacy & data:**
> - "Download my data" button — generates a JSON + PDF export.
> - "Delete my account" — opens a destructive flow with multi-step confirmation.
> - "Data sharing" — toggles for: anonymized data used to improve matching (default on, user can opt out), aggregate analytics shared with research partners (default off).
> - "Connected applications" — list of OAuth-connected apps with a "Revoke" button each.
>
> **Security:**
> - Password change (current + new + confirm).
> - 2FA setup (TOTP via authenticator app + recovery codes display).
> - Active sessions list with device + location + last active + "Sign out" per session, plus "Sign out everywhere".
> - Recent security events log (read-only).
>
> **Appearance:**
> - Theme: Light / Dark / System (radio).
> - Density: Comfortable / Compact (radio).
> - Reduce motion (Switch, defaults to system preference).
>
> **Danger zone:**
> - Card with `--danger` 1px border.
> - "Delete account" with destructive primary button.
> - Confirmation requires typing the account email.
>
> **Animations:**
> - Toggle switches animate per shadcn defaults (220ms ease).
> - "Saved" chips fade in/out per Module 9.
> - Section transitions on nav click: 160ms fade between sections — no left/right slides.
>
> **Strict constraints:**
> - Privacy defaults are private-first. Onboarding-set values that limit visibility should never be loosened by accident.
> - Destructive actions always require typed confirmation (not just a button).

---

## Module 17 — Career Coach Marketplace

**Goal:** A marketplace where verified human coaches list services and job seekers can book sessions.

**Prompt:**

> Build the coach marketplace at `/coaches`. Use the design system from Module 1.
>
> **Layout:**
> - Similar to Job Search (Module 6): filter sidebar + results grid.
>
> **Filters:**
> - Specialty: Resume review, Interview prep, Salary negotiation, Career change, Industry-specific.
> - Industry: Tech, Finance, Healthcare, Design, etc.
> - Coach background: Former recruiter, Hiring manager, Executive coach, Industry expert.
> - Language spoken.
> - Price range (slider).
> - Available within: 24h, 3 days, 1 week.
>
> **Coach card (grid, 3 columns desktop):**
> - Top: coach photo (square, 4px radius), name, headline (e.g., "Former Google recruiter, 12 years experience"), `Verified` chip.
> - Specialties as small chips.
> - Languages spoken (chips).
> - Rating: a single decimal (e.g., "4.9") with `text-base` weight 600 and a small Lucide `Star` icon (filled, no glow). Below: "(124 sessions)" in `--muted` `text-xs`.
> - Starting price: "from $45 / 30 min".
> - Primary button "View profile".
>
> **Coach profile page (`/coaches/[slug]`):**
> - Two-column: left is the long profile (about, specialties, experience timeline, sample feedback, FAQ). Right is a sticky booking card.
> - Booking card:
>   - Services list (each with name, duration, price). Click to select.
>   - Calendar widget showing the coach's available 30-minute slots in the user's local time.
>   - Primary button "Book session" (disabled until service + slot selected).
> - Review section at the bottom: each review has a star rating, the reviewer's first name + last initial, the role they were coached on, and the date. Coach can respond to reviews with a "Coach response" indented block.
>
> **Booking confirmation flow:**
> - On clicking "Book session": a modal collects a 1-paragraph "What you want to focus on" message + payment details.
> - Payment via Stripe Elements (mock the integration).
> - On confirmation: a `--success` page with session details, calendar export buttons (Google, Outlook, .ics), and "Prepare for your session" guide.
>
> **Animations:**
> - Coach card hover per design system.
> - Calendar slot selection: clicking a slot highlights it with `--ink` background and white text over 150ms.
> - Modal entrance: 200ms fade + scale 0.98 → 1.
>
> **Strict constraints:**
> - No fake urgency ("Only 2 slots left this week!").
> - Coach claims must be backed by Verified chips that link to evidence (former employer link, credential check). If unverified, don't show the claim.

---

## Module 18 — Admin Panel

**Goal:** A staff-only admin panel for verification, moderation, karma adjustments, and analytics.

**Prompt:**

> Build the admin panel at `/admin/*`. Use the design system from Module 1. Access is gated behind an admin role check.
>
> **Layout:**
> - Same persistent sidebar+topbar pattern, but the sidebar has admin nav: Overview, Employer Verification, Content Moderation, Karma Management, User Support, Platform Analytics, Audit Log.
> - Top bar shows "Admin" label in a small `--warning-soft` chip to make the role visible.
>
> **Overview:**
> - 6-card stat strip: total users (job seekers + employers), MAU, active jobs, applications today, open moderation queue count, open verification queue count.
> - Below: 2 line charts (Recharts): MAU over the last 90 days, applications per day. Lines in `--ink`. No gradients in chart fills — outlines only, with a single light `--surface-2` fill below the line if absolutely necessary.
>
> **Employer Verification queue:**
> - DataTable of pending verifications. Columns: company name, submitted date, submitter email, doc preview (icon link), domain match status (green / red dot), industry.
> - Row click opens a detail drawer with the uploaded business registration doc (PDF preview), company info, and 3 primary actions: Approve, Reject (with reason), Request more info.
>
> **Content Moderation:**
> - Tabs: Reports (user-reported content), Auto-flagged (system-flagged jobs / profiles / messages), Reviews (employer review moderation).
> - Each item is a row showing the flagged content snippet, the reporter (if any), the flag type, and a Resolve dropdown.
>
> **Karma Management:**
> - Search a user by email. View their current karma breakdown.
> - Allow manual adjustment with a required reason (mandatory free-text + dropdown for adjustment type). All adjustments are logged in the audit log.
>
> **User Support:**
> - Ticket queue (mock the data). Each ticket has: user, subject, status, priority, assigned admin, last update.
> - Click opens a detail view with the conversation thread, internal notes, and a reply composer.
>
> **Platform Analytics:**
> - Multiple chart panels using Recharts: cohort retention, funnel from sign-up to first application, employer NPS over time, geographic heat map of users.
> - Each panel has a date range selector (Last 7d, 30d, 90d, Custom).
>
> **Audit Log:**
> - Append-only log of all admin actions: who, what, when, on whom, with the reason.
> - Filterable by admin, action type, and date range.
>
> **Animations:**
> - Standard hover transitions per design system.
> - Chart animations: 600ms ease-out on first paint only.
>
> **Strict constraints:**
> - Every destructive admin action has a typed confirmation.
> - Admin actions cannot bypass user privacy: even admins cannot read user messages or private notes (they can see metadata and that messages exist, but content access requires a documented support request from the user).

---

## Part 3 — Cross-Cutting Concerns

These apply to every module. Add to your prompt when relevant.

### 3.1 Responsive Behavior

Three breakpoints:
- **Mobile**: `< 640px`. Single column. Sidebar becomes a drawer. Filters become a bottom sheet.
- **Tablet**: `640-1024px`. Two columns become side-by-side cards. Sidebar can be collapsed to icon-only.
- **Desktop**: `> 1024px`. Full layout as specified.

### 3.2 Loading States

- **Page-level**: skeleton screen matching the final layout. No spinners.
- **Action-level** (button click, form submit): inline spinner inside the button replacing the label, button disabled.
- **Background fetches**: do not block the UI. Show new data with a 200ms fade-in when it arrives.

### 3.3 Error States

- **Field errors**: 16px helper text below the input in `--danger`, with the input border in `--danger`.
- **Page errors (500/404)**: centered EmptyState with icon, headline, body, and recovery actions.
- **Action errors**: toast in the bottom-right, `--danger-soft` background with `--danger` left border, dismissible.

### 3.4 Internationalization

- All user-facing strings go through an `i18n` helper, even if only English is loaded initially.
- Numbers, dates, and currencies render via `Intl.NumberFormat` and `Intl.DateTimeFormat` with the user's locale.
- RTL support reserved for the Arabic rollout in Phase 4.

### 3.5 Performance Budget

- Largest Contentful Paint < 2.5s on 4G.
- Total JS shipped per route < 250KB gzipped.
- Use Next.js dynamic imports for heavy components (rich text editor, video recorder, charts).
- Images use `next/image` with appropriate sizes.

### 3.6 Testing Hooks

- Every interactive element has a `data-testid` attribute following the pattern `module-component-action` (e.g., `jobs-apply-button`).
- Form fields have `data-testid` matching the field name.

---

## Part 4 — Order of Build

A recommended build order, optimized for parallelizable work after Module 1:

1. **Week 1-2:** Module 1 (Design System) — blocking dependency for everything else.
2. **Week 3:** Module 2 (Landing) and Module 3 (Auth) in parallel.
3. **Week 4-5:** Module 4 (Onboarding), Module 5 (Dashboard), Module 9 (Profile) — the core job seeker shell.
4. **Week 6-7:** Module 6 (Job Search) and Module 7 (Job Detail + Apply) — the discovery+apply spine.
5. **Week 8:** Module 8 (Application Tracker) — completes the seeker MVP.
6. **Week 9-10:** Module 12 (Employer Dashboard), Module 13 (Job Posting), Module 14 (Pipeline) — employer MVP.
7. **Week 11:** Module 15 (Messaging) — connects both sides.
8. **Week 12:** Module 16 (Settings) — closes the privacy gaps.
9. **Phase 2:** Modules 10 (Coach), 11 (Skills), 17 (Coach marketplace), 18 (Admin).

---

## Closing Note

The design discipline matters more than the feature list. **A platform built with this design language will feel obviously different from anything LinkedIn or Bdjobs could ship next year — not because of cleverness, but because of restraint.** Restraint is the differentiator.

If, at any point, a feature request feels like it would compromise the design rules in Part 1 §1.2, choose the rule. The product earns trust by feeling serious and consistent.

---

*End of TalentBridge Module Build Prompts*
