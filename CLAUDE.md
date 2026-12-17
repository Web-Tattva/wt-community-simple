# wt-community-simple: Temples, NGOs, Community & Events, "Simple Clean"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the **Temples, NGOs, Community & Events** family in the **Simple Clean** style: clean white layout, one accent colour, clear type, Tailwind + CSS transitions only (no JS animation library). It is the fastest kit and the default for budget sites.

Signature moment: **Simple, fast, accessible; notices and events first** — pinned notices and the next upcoming event appear above the fold right beside the hero, with a live event countdown, donation progress bars, and an 80G receipt flow.

The demo is a fictional community welfare organisation (**"Sahyog Seva Sangh"**, Indiranagar, Bengaluru, INR amounts). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/` and the theme tokens.

Frontend only. Forms, event RSVPs and donations are UI-only with mock responses (see `src/lib/forms.ts`). A backend will replace the data layer later.

## Niches this template suits

Any community, civic, spiritual, charitable or public-event organisation (21+ categories):

- **NGOs & Welfare**: NGOs, charitable trusts, foundations, community organisations, social welfare organisations, educational trusts, animal shelters.
- **Temples & Spiritual**: Temples, religious organisations, spiritual centres, meditation organisations, religious event organisers, heritage organisations, cultural associations.
- **Events & Public Venues**: Event ticketing companies, museums, exhibition organisers, gaming centres, escape rooms, amusement centres, water park operators.
- **Not a good fit**: Local home-repair trades with instant quantity calculators (use `wt-services-simple`) or multi-product e-commerce carts.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · next/font · zod 4 (lazy-loaded on form pages via `src/lib/lazy-resolver.ts`) · react-hook-form · pnpm. **No animation library**: motion is Tailwind + CSS transitions only.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from `content/*.json` or `data/*.json`.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files directly. `data.ts` is server-only.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. `pnpm validate` must pass.
4. **Keep the template generic within its family.** Nothing Bengaluru- or NGO-specific in components; all copy, timings, causes and events live in JSON.
5. **Visual values live in `src/theme/tokens.ts`** and `src/theme/fonts.ts`. Never hard-code colours in components.
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes. Every dynamic route has `generateStaticParams` and `dynamicParams = false`.
7. **Performance budget.** Lighthouse mobile performance 85+ (90+ with `features.lite`). Keep `<Reveal>` off above-the-fold content, no `backdrop-blur` on sticky headers, use native `<details>` for FAQs, native HTML Popover API for the mobile menu, and `lazyZodResolver` for forms.
8. **Honest content.** Placeholder testimonials, team, stats and reports carry `"sample": true` and show a visible "Sample" badge.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"teal"` (default): NGOs, community organisations, social welfare, animal shelters.
  - `"saffron"`: Temples, spiritual centres, cultural associations, religious events.
  - `"indigo"`: Educational trusts, museums, foundations, exhibition organisers.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts` and `COLOR_PRESET_NAMES` in `src/theme/presets.ts`.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/modern` (default): Plus Jakarta Sans headings + Inter body.
  - `./font-pairings/classic`: Source Serif 4 headings + Source Sans 3 body (temples, heritage, trusts).

## Sections & Family UI Blocks

Every section is a component in `src/components/sections/` taking data and copy as props. Each page lists its section order in `content/site.json` → `pages.<page>.sections`, rendered by `<SectionList>` (`src/components/sections/registry.tsx`).

### Shared sections (`SHARED_SECTION_KEYS`)

| Key | Component | Props (besides `tone`, `id`) | Data |
| --- | --- | --- | --- |
| `notices` | `NoticesSection` | `copy`, `notices`, `learnMoreLabel` | `data/notices.json` |
| `causes` | `CausesSection` | `copy`, `causes`, `ui`, `learnMoreLabel`, `viewAll?` | `data/causes.json` |
| `events` | `EventsSection` | `copy`, `events`, `ui`, `viewAll?` | `data/events.json` |
| `countdown` | `CountdownSection` | `copy`, `event?`, `ui` | `data/events.json` (next featured) |
| `timings` | `TimingsSection` | `copy`, `timings`, `grouped?`, `notice?`, `viewAll?` | `data/timings.json` |
| `stats` | `StatsBand` | `stats`, `title` | `data/stats.json` |
| `live` | `LiveSection` | `copy`, `live`, `playLabel`, `viewAll?` | `data/live.json` |
| `gallery` | `GalleryGrid` | `items`, `closeLabel` | `data/gallery.json` |
| `testimonials` | `Testimonials` | `testimonials`, `sampleLabel` | `data/testimonials.json` |
| `volunteerCta` | `VolunteerCtaSection` | `copy`, `externalLabel` | `site.json` → `blocks.volunteerCta` |
| `faq` | `FaqSection` | `copy?`, `faqs`, `limit?`, `viewAll?` | `data/faqs.json` |
| `cta` | `CtaBand` | `title`, `subtitle?`, `primary`, `secondary?`, `externalLabel` | `site.json` → `blocks.cta` |
| `team` | `TeamGrid` | `team`, `sampleLabel` | `data/team.json` |

### Family UI blocks (`src/components/features/`)

- `DonationProgress` (`donation-progress.tsx`): Accessible INR progress bar (`raisedInr`, `goalInr`, `supportersCount`, `labels`).
- `EventCountdown` (`event-countdown.tsx`): Live Days/Hours/Minutes countdown (`targetDateIso`, `labels`).
- `TimingsCard` (`timings-card.tsx`): Programme/darshan timing card (`item`).
- `DonateFlow` (`donate-flow.tsx`): Cause selector, one-time/monthly toggle, INR presets + custom amount, 80G PAN validation, mock payment & printable 80G receipt screen.
- `EventsDirectory` (`events-directory.tsx`): List / Calendar month view toggle + category filter.
- `EventRsvpForm` (`event-rsvp-form.tsx`): Pass/seat selector with live INR total and mock pass reference.
- `VolunteerForm` (`volunteer-form.tsx`): Area, role, availability form with mock reference.
- `YouTubeLite` (`youtube-lite.tsx`): Click-to-load YouTube embed with local WebP poster fallback.
- `ReportsDirectory` (`reports-directory.tsx`): Category filter + mock PDF download preview.
- `GalleryFilter` (`gallery-filter.tsx`): Category filter for gallery photos.

## Pages and routes

`/` · `/about/` · `/causes/` · `/causes/<slug>/` · `/donate/` · `/events/` · `/events/<slug>/` · `/timings/` · `/gallery/` · `/live/` · `/volunteer/` · `/reports/` · `/faq/` · `/contact/` · `/legal/<slug>/` · `404`

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business` (name, category, registrationNo, pan80g), `contact`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features`, `blocks`, `pages` (copy + section order), `ui` |
| `content/legal.json` | Review privacy / terms / refund wording for the niche |
| `data/notices.json` | Pinned community notices & urgent alerts |
| `data/causes.json` | Causes or Sevas, INR goals, raised amounts, impact tiers |
| `data/events.json` | Upcoming festivals, camps, workshops, dates, venues, entry fees |
| `data/timings.json` | Daily & weekly darshan / programme / office timings |
| `data/reports.json` | Annual reports, audited financials, 80G/12A certificates |
| `data/live.json` | YouTube live stream ID, schedule, poster and past recordings |
| `data/gallery.json` | Categorised community photos |
| `data/stats.json`, `data/team.json`, `data/testimonials.json`, `data/faqs.json` | Impact counters, trustees, community voices, FAQs |
| `public/images/`, `src/app/icon.svg` | WebP images (≤ ~200 KB each) and favicon |
