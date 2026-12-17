# wt-community-simple

Web Tattva foundation template for the **Temples, NGOs, Community & Events** family in the **Simple Clean** style.

- **Demo niche:** Sahyog Seva Sangh (Community Welfare Organisation, Indiranagar, Bengaluru, INR)
- **Signature moment:** Simple, fast, accessible — notices and upcoming events first
- **Stack:** Next.js 16 (App Router, static export), React 19, TypeScript strict, Tailwind CSS 4, zod 4, react-hook-form (CSS transitions only)

## Pages

- `/` — Home (Hero with pinned notices & next event, Notices, Countdown, Causes, Events, Timings, Impact Stats, Live Stream, Testimonials, Volunteer CTA, FAQ, CTA)
- `/about` — Story, principles, impact stats, trustees
- `/causes` & `/causes/[slug]` — Active causes & sevas with INR progress bars and impact tiers
- `/donate` — Preset INR amounts, monthly/one-time toggle, 80G PAN validation, mock payment & printable 80G receipt
- `/events` & `/events/[slug]` — List + Calendar month view, category filter, and RSVP / pass booking UI
- `/timings` — Daily & weekly programme / darshan timings
- `/gallery` — Filterable photo gallery
- `/live` — Click-to-load YouTube Live embed & past recordings
- `/volunteer` — Volunteer registration form
- `/reports` — Filterable annual reports, financials & 80G/12A certificates
- `/faq` & `/contact` — Native `<details>` FAQs, contact form & click-to-load map

## Screenshots

| Desktop (1440×900) | Mobile (360×800) | Key Interaction (Donate 80G Flow) |
| --- | --- | --- |
| ![Desktop](docs/screenshots/desktop.png) | ![Mobile](docs/screenshots/mobile.png) | ![Interaction](docs/screenshots/interaction.png) |

## Commands

```bash
pnpm install
pnpm validate   # Validate all JSON content & cross-links
pnpm lint       # ESLint
pnpm typecheck  # Next typegen + tsc --noEmit
pnpm build      # Validate + static export to out/
pnpm preview    # Serve out/
```
