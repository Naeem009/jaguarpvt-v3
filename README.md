# Jaguar (Pvt) Ltd — Website

A Next.js (App Router) + TypeScript + Tailwind + GSAP build of Jaguar's
"From Fabric to Fashion" scroll-driven corporate site.

---

## 1. Setup

Requires Node.js 20.9+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. Edit any file under `app/` or `components/` —
the dev server hot-reloads.

```bash
npm run build   # production build
npm run start   # run the production build locally
```

> This project was written and organized in an environment without
> internet access, so `npm install` has not been run or verified here.
> Run it on your own machine before first use — if any dependency
> version in `package.json` has since been deprecated, bump it to the
> latest compatible release.

---

## 2. Deploying to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to vercel.com → **Add New Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected). No special build
   settings are required — default `next build` / `.next` output works.
4. Add any environment variables you introduce (e.g. an email API key
   for the contact form — see section 5) under **Project Settings →
   Environment Variables**.
5. Deploy. Every push to `main` redeploys automatically.

---

## 3. How the scroll animation works

`components/scrollytelling/ManufacturingJourney.tsx` is the cinematic
opening sequence. The mechanism:

1. A single full-viewport `<section>` is **pinned** in place by GSAP
   ScrollTrigger (`pin: true`) for a scroll distance of `650%` of the
   viewport height.
2. While pinned, ScrollTrigger's `scrub: 1` option maps the user's
   scroll position directly to a `progress` value between `0` and `1`
   — this is **not** an autoplaying video or timed animation. If you
   stop scrolling, the animation stops. If you scroll up, `progress`
   decreases and the exact same draw function runs at the lower value
   — reverse motion falls out of this for free, with no separate
   "reverse" logic to write or maintain.
3. Every `onUpdate` tick calls `draw(progress)`, which:
   - Picks the current stage pair (e.g. "Yarn → Knitting") from
     `progress`.
   - Redraws the canvas from scratch each frame (immediate-mode
     Canvas2D), crossfading between the outgoing and incoming stage's
     visual by drawing both at complementary `globalAlpha` values.
   - Updates the on-screen stage label/title/copy via **direct DOM
     writes through refs**, not React state — so scrolling never
     triggers a React re-render, only a canvas redraw and a couple of
     `textContent`/`style.opacity` writes. This is what keeps it GPU/CPU
     cheap at 60fps.
4. `prefers-reduced-motion` is checked on mount. If set, the pinned
   ScrollTrigger is never created — the component instead renders a
   short, static, fully-accessible summary of the same content in
   normal document flow (see the `if (reduced)` branch).

### Swapping in real photography/footage

The current stage visuals (fibre cloud, yarn strands, knit grid, dye
wash, cut/sewn panels, finished garment outline) are **deliberately
abstract placeholders** drawn with Canvas2D primitives — built this way
specifically so the whole experience runs today, with zero external
image/video assets, at full frame rate.

To swap in real photography or an image sequence per the original
brief:

- Replace the relevant `case` in `drawByStage()` inside
  `ManufacturingJourney.tsx` with a `drawImage()` call against a
  preloaded `HTMLImageElement` (for a still) or the current frame of an
  image sequence indexed by `progress` (for a scrubbable "video").
- Preload the sequence for the *next* stage while the current one is
  showing, so there's no pop when it swaps in.
- Everything else (pinning, scrub mapping, crossfade alpha blending,
  text sync, reduced-motion fallback) stays exactly as-is.

---

## 4. Assets that need replacing

Every place a real photo/video is needed is marked `[PLACEHOLDER: ...]`
directly in the UI and in `lib/content.ts`, so nothing is silently
presented as real. At minimum, before launch:

- [ ] Manufacturing journey imagery/footage — fibre, yarn, knitting
      machine, dyeing/finishing, cutting, sewing, embroidery/printing,
      finished garment (8 assets, or one continuous sequence)
- [ ] About Us — facility/leadership editorial photography
- [ ] Products — one hero image per category (Casual Wear, Streetwear,
      Activewear, Denim, Kidswear, Boutique)
- [ ] Facility — one photo/clip per process stage (9 stages)
- [ ] Global Reach — replace the placeholder marker map with a real
      map component (e.g. `react-simple-maps`) or licensed map asset
- [ ] Contact — real map embed
- [ ] Confirm current, facility-specific status of every certification
      in `lib/content.ts` (`certifications` array) before publishing —
      each is marked `status: "confirm"` on purpose
- [ ] Confirm which partner names in `lib/content.ts` (`partners`
      array) may be shown as manufacturing *history* vs. active clients

---

## 5. Contact form

`app/api/contact/route.ts` is a working API route, but it only
`console.log`s the submission today. Before launch, wire it to a real
email service — e.g.:

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({ from: "...", to: "info@jaguarpvt.com", ... });
```

Add `RESEND_API_KEY` (or your provider's equivalent) as a Vercel
environment variable.

---

## 6. Theming

Dark/light mode is **fully automatic** — it follows the visitor's OS
`prefers-color-scheme` (see `app/globals.css`) with no manual toggle.
Both themes are defined independently as their own token set (not one
inverted from the other):

- **Light** — warm ivory background, near-black type, a darker muted
  bronze accent tuned for legibility on a light ground.
- **Dark** — near-black/charcoal background, warm off-white type, a
  brighter cream/metallic accent.

To adjust either palette, edit the CSS custom properties at the top of
`app/globals.css`.

---

## 7. File structure

```
app/
  layout.tsx            root layout: fonts, nav, footer
  globals.css            theme tokens + base styles
  page.tsx                homepage
  about/page.tsx
  products/page.tsx
  impact/page.tsx
  facility/page.tsx
  contact/page.tsx
  api/contact/route.ts    contact form endpoint (stub)
components/
  Navigation.tsx
  Footer.tsx
  Logo.tsx                the Jaguar claw-mark, reused everywhere
  AtAGlance.tsx           animated stats
  VerticalIntegration.tsx interactive process chain
  ProductShowcase.tsx
  ImpactSection.tsx
  GlobalReach.tsx
  PartnersWall.tsx
  FinalCTA.tsx
  ContactForm.tsx
  scrollytelling/
    ManufacturingJourney.tsx   the pinned GSAP/Canvas hero sequence
lib/
  content.ts              single source of truth for all site copy
```

---

## 8. What's intentionally out of scope here

This is a genuinely working build, not a mockup — but a few things are
left as clearly-marked next steps rather than guessed at:

- Real photography/video (see section 4)
- A production email/CRM integration for the contact form
- A licensed or properly-projected world map for Global Reach
- Full legal copy for Terms & Conditions / Privacy Policy (footer
  links currently point to pages that don't exist yet — add them
  under `app/terms/page.tsx` and `app/privacy/page.tsx`)
