# Vibes Effect Media: Design System

Single reference for building and revising pages. If a rule here conflicts with a page you're building, change the page or change this document. Don't quietly diverge.

## 1. Brand direction

Vibes Effect Media is a premium Nigerian visual-storytelling studio. The site should feel **editorial, cinematic, and warm**, never corporate or decorative.

Principles, in priority order:

1. **The work leads.** Photography and video are the design. Type and UI stay out of their way.
2. **Three colours.** Royal blue leads, white carries the page, gold accents. Ink navy is a neutral for text and photo overlays, not a fourth brand colour. Add space before adding ornament.
3. **One clear next step per screen.** Every page ends in a conversion point (quote, call, enquiry).
4. **Legible first.** Contrast, tap size, and load weight are design constraints, not polish.
5. **Consistency over novelty.** Reuse existing patterns before inventing a treatment.

## 2. Design tokens

### Colour

**Brand palette:** royal blue (primary, Tailwind `blue-500`), white (secondary), gold (accent). Rough proportion across the site: white 60%, blue 30%, gold under 10%.

Use Tailwind's palette classes as the source of truth for blue. Don't hard-code hex values, because the rendered value differs between Tailwind v3 and v4 (v4 defines its palette in oklch).

| Token | Tailwind | Use | Contrast with white |
| --- | --- | --- | --- |
| Brand blue | `blue-500` (≈`#3b82f6`) | Brand identity: icons, focus rings, active indicators, borders, large blue sections holding large text (24px+) | ≈3.7:1 |
| Blue, text-safe | `blue-600` | Any surface or text where small white text (or small blue text on white) appears: buttons, footer, nav dropdowns, text links | ≈5.2:1 |
| Blue, hover | `blue-700` | Hover and pressed for `blue-600` | ≈6.6:1 |
| Canvas | `white` | Secondary: page and card surface, text on blue | n/a |
| Canvas soft | `#f7f8fa` | Alternate section background (a tint of white, not a new colour) | n/a |
| Gold | `#c9a84c` | Accent: rules, small marks, eyebrows and highlights **on ink or ink-tinted photography only** | ≈2.3:1 (fails on white) |
| Gold, text on light | `#8a6d1f` | Gold-family text on white when a gold eyebrow is wanted | ≈4.9:1 |

`blue-500` is the brand colour. `blue-600` and `blue-700` are darker steps of the same blue, used where text sits on or in the colour. Visitors read them as one blue.

Neutrals (support the palette, don't compete with it):

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#071422` | Body text, image overlays, gallery lightbox, dark gold-bearing surfaces |
| `ink-muted` | `rgba(7,20,34,.65)` | Supporting copy (≈5.8:1 on white) |
| `border` | `rgba(7,20,34,.10)` | Dividers, quiet card edges |
| `on-dark-muted` | `rgba(255,255,255,.70)` | Secondary text on `ink` only. On blue surfaces use solid white (70% white on `blue-600` is about 3.3:1). |
| `error` | `#b42318` | Form errors and destructive states only (≈6.6:1) |

Blue rules:

- `bg-blue-500` with small white text fails AA (3.7:1). Buttons, footer, and dropdowns with 10 to 12px labels use `bg-blue-600`. Use `bg-blue-500` only for surfaces with large text, decorative fills, and non-text elements.
- Small blue text on white (text links, labels) uses `text-blue-600`, not `text-blue-500`.
- Success states use `blue-500` plus a text message, never colour alone.

Gold rules:

- Gold on white is about 2.3:1, on `blue-600` about 2.3:1, and on `blue-500` about 1.6:1. So **gold never carries text or meaningful icons on white or blue**. Text-bearing gold goes on `ink` (about 8:1) or over a navy-tinted photo.
- On white and blue surfaces, gold is decorative only: a 2px rule, a small divider mark, an underline flourish. Never the only signal for anything.
- Footer and blue sections use white for accents, not gold.
- One gold moment per section, at most.

Other rules:

- Small text (under 18px, or under 14px bold) needs 4.5:1.
- Red is not a brand colour; it exists only as `error`. Delete the legacy `primary` red, `secondary`, `accent-gold`, `accent-gold2`, and `accent-dark` Tailwind tokens once nothing references them.
- Section rhythm: white → soft canvas → blue → photography, with gold appearing only as accents inside them.

### Typography

| Role | Font | Spec |
| --- | --- | --- |
| Display | Playfair Display, then Georgia, serif | Sentence case. `tracking-[-0.03em]` to `-0.045em`, leading 1.05 to 1.15. Weight 500 to 700. |
| Body | Georgia, serif | 16px minimum for reading copy (mobile and desktop), up to 18px. Line-height 1.6 to 1.75. 14px is for captions only. |
| Labels, eyebrows, controls | Inter, then system sans | 11 to 12px, 700 to 800, uppercase, tracking `0.12em` to `0.18em`. |
| Navigation | Inter, then system sans | 11px, 800, uppercase, tracking `0.12em`. |

- Never set display headings in uppercase.
- Load Playfair Display and Inter with `font-display: swap` and only the weights in use.
- Home hero title scales fluidly from 28px (smallest phones) to 72px (large screens). Use `clamp()`, not stacked breakpoints.
- Line length: 60 to 75 characters for body copy.

### Spacing, layout, shape

- Containers: `max-w-7xl` standard, `max-w-6xl` for hero copy, `max-w-3xl` for long reading text.
- Page gutters: `px-5` → `sm:px-8` → `lg:px-12`.
- Section padding: `py-14` → `sm:py-20` → `lg:py-28` (hero and major sections). Don't mix rhythms within a page.
- Grid gaps: `gap-10` to `gap-16`.
- Corners: square by default. Pill shape only for the home-hero primary button. No rounded cards.
- Shadows: one soft shadow for cards and the scrolled navbar (`0 1px 2px rgba(7,20,34,.06), 0 8px 24px rgba(7,20,34,.06)`). Nothing heavier.
- Dividers: 1px `border`. Prefer them to boxed cards.

### Z-index scale

`content 0` · `sticky/section 10` · `navbar 50` · `dropdown 60` · `overlay/lightbox 80` · `toast 90` · `loader 100`. Don't invent values outside this list.

### Motion tokens

Duration 150 to 300ms, `ease-out`. Nothing longer unless it is the route loader fade.

### Tailwind v4 tokens

Define tokens once in `src/index.css` so utilities and CSS variables stay in sync:

```css
@theme {
  --color-canvas-soft: #f7f8fa;
  --color-gold: #c9a84c;
  --color-gold-ink: #8a6d1f;
  --color-ink: #071422;
  --color-error: #b42318;
  --font-display: "Playfair Display", Georgia, serif;
  --font-body: Georgia, serif;
  --font-ui: "Inter", system-ui, sans-serif;
}
```

## 3. Page structure

Every routed page sits inside the shared navbar and footer. Content starts at `pt-[76px]` unless it opens with a full-bleed hero designed to sit under the navbar.

Standard sequence:

1. Hero or editorial introduction (one `h1`).
2. Story, service, gallery, or detail sections.
3. Conversion section: quote, call, or enquiry.
4. Footer.

Alternate white, soft-canvas, and blue sections on purpose, with photography as the fourth surface. Never stack two image-heavy dark blocks, or two blue blocks, without a white section between them.

## 4. Components

### Navigation

- Fixed, 76px tall, `z-50`.
- Transparent with white text only over the home hero before scroll. Everywhere else: white, ink text, subtle shadow.
- Hides on scroll down, returns on scroll up.
- Desktop dropdowns: compact `bg-blue-600` panels, fade plus a few pixels of vertical movement.
- Desktop nav starts at `md`. The standalone booking CTA appears at `lg`.
- Mobile: full-screen white overlay, large serif links, one full-width `bg-blue-600` booking button. Trap focus while open, close on Escape, and restore focus to the trigger.

### Hero

- Full or near-full viewport, edge-to-edge image.
- Overlay: flat `ink` tint (about 20 to 35%) plus a stronger bottom gradient. Tune the overlay for text contrast rather than weakening the text.
- Home hero copy is centred. Inner-page heroes are left-aligned editorial.
- At least one primary action. On small screens, actions stack and go full width.
- Use `100svh`, not `100vh`, so mobile browser chrome doesn't clip the hero.
- The hero image is the LCP element: eager-load it, size it correctly, no lazy loading.

### Buttons and links

| Type | Spec |
| --- | --- |
| Primary | `bg-blue-600`, white, 11px, 800, uppercase, wide tracking, `px-6/7 py-4`, optional `ArrowUpRight`. Hover: lift 2px, `hover:bg-blue-700`. |
| Secondary | Transparent, 1px ink border (white on dark), same type spec. Hover fills. |
| Text action | `text-blue-600` uppercase label, optional arrow or underline. Hover to ink. |

- Minimum tap target 44 × 44px.
- Labels are specific: "Get a quote", "Send inquiry", "Book a call". Never "Click here" or "Learn more".
- Disabled and loading states: reduce opacity to 50%, disable pointer events, swap the arrow for a spinner. Keep the label.
- Real links (`<a>`) for navigation, `<button>` for in-place actions.

### Forms

- Transparent inputs with a single bottom border. Labels are uppercase, 11px, bold, tracked.
- Focus: bottom border turns `blue-500` **and** a visible focus ring. The colour change alone is not enough.
- Errors: `error` text under the field, plus an icon. Never colour alone. Validate on blur and submit, not on every keystroke.
- One column on mobile, two from `sm` where sensible.
- Success: a `blue-500` check mark, one sentence confirming what happened, one sentence on what happens next and when.
- Phone fields accept Nigerian formats (`0803…` and `+234803…`). Don't reject valid local numbers.
- Offer WhatsApp as a contact route wherever a phone number appears.

### Cards

White, soft shadow, square corners, 1px divider where needed. No nested cards.

### Footer

- `bg-blue-600` background, solid white text. Four columns on desktop, one on mobile.
- White-on-blue social icon buttons, compact link lists. Optionally a 2px gold rule above the bottom legal row, decorative only.
- Contact details come from `src/lib/siteMeta.ts` only. Never hard-code them in components.

### Feedback states

Every data-driven surface defines all four: **loading** (skeleton matching final layout, not a spinner over blank space), **empty**, **error** (what failed, what to do), **success**. The route-level loader waits for image readiness, then fades. Don't add page-specific loaders without a real loading need.

## 5. Imagery and video

- Authentic event, corporate, portrait, and behind-the-scenes work. The image must carry the narrative.
- `object-cover` with a deliberate focal point (`object-position`) on every crop.
- Marketing images: Cloudinary with `q_auto,f_auto` and explicit width transforms. Always provide `width`/`height` or `aspect-ratio` to prevent layout shift. Lazy-load everything below the fold.
- Alt text: concise and descriptive. Decorative backgrounds get empty `alt=""`.
- Video: `preload="metadata"`, poster image always set, no autoplay with sound. Background loops are muted, `playsinline`, and paused under `prefers-reduced-motion`.
- Icons: Lucide only, 1.5 to 2px stroke, 15 to 24px. One icon style per component.

## 6. Client gallery *(proposed, not yet built)*

Private galleries are a different context from the marketing site: the visitor is a client, often on mobile, often emotional about their photos. Keep the same tokens but calmer and more functional.

- **Entry:** a single centred screen: studio wordmark, gallery title, PIN field, one primary action. PIN input is numeric (`inputmode="numeric"`), large, and works with paste. Errors are generic ("That PIN doesn't match") and never reveal whether a gallery exists. Show a clear lockout message after repeated failures.
- **Layout:** white canvas, no dark heroes. A short header (client and event name, date, photo count, download all), then a masonry or uniform grid with tight 4 to 8px gaps. Photos are the only colour.
- **Display images:** compressed WEBP with reserved aspect ratios and blurred low-quality placeholders. Load progressively.
- **Lightbox:** full-screen `ink` overlay at `z-80`, keyboard arrows and Escape, swipe on touch, focus trapped, counter ("12 / 148"), download button always visible.
- **Downloads:** originals via signed URLs. Say the file size before download. Show progress for bulk downloads and handle expired links with a "Request a new link" action, not a raw error.
- **States:** skeleton grid while loading, friendly expired-gallery message with a contact action, and an empty state for galleries with no photos yet.
- **Privacy:** no indexing (`noindex`), no gallery content in link previews, no third-party trackers on gallery routes.

## 7. Voice and copy

- Direct, warm, professionally assured. Short sentences. First person plural ("we") for the studio, "you" for the client.
- Sentence case for headings. Uppercase only for labels.
- Lead with what the client gets, not what the studio does.
- Prices in naira with the ₦ symbol and thousands separators (₦150,000). State what's included.
- No filler ("passionate", "world-class", "unforgettable moments") without a specific behind it.
- Check every string for encoding artifacts and consistent contact details.

## 8. Motion

- Reserve motion for hierarchy and feedback: button lift, dropdown fade, gentle image scale on gallery hover (at most 1.03).
- Wrap all nonessential animation in `prefers-reduced-motion: no-preference`.
- No parallax, no scroll-jacking, no auto-advancing carousels.

## 9. Responsive and performance

- Mobile first. Convert to a single column before text or controls feel cramped.
- Test at 360px, 390px, 768px, 1024px, 1440px. Check every fixed, overlay, and image-led surface for contrast and tap size.
- Performance budget per page: hero image under 200KB delivered, other above-the-fold images under 120KB each, no layout shift from images or fonts, no third-party scripts without a reason recorded here.
- Assume slow, unstable mobile connections. Every page must be usable before its below-the-fold images finish loading.

## 10. Accessibility and release checklist

A page isn't done until:

- [ ] One `h1`, logical heading order.
- [ ] All text meets 4.5:1 (3:1 for 18px+ or bold 14px+).
- [ ] Visible focus on every interactive element, keyboard-operable menus, forms, lightbox.
- [ ] Meaningful images have `alt`, decorative ones have `alt=""`.
- [ ] No `href="#"`. Unfinished actions are omitted or implemented.
- [ ] Every nav and footer link resolves to a route.
- [ ] `SEO` component set: title, description, canonical, structured data where relevant.
- [ ] Contact details match `src/lib/siteMeta.ts`.
- [ ] Tested with `prefers-reduced-motion` on.
- [ ] Tested at mobile widths on a real device or emulator.

## 11. Do and don't

| Do | Don't |
| --- | --- |
| Let one photograph carry a section | Fill sections with stock imagery |
| Use `blue-600` wherever small text meets blue | Put 11px white text on `bg-blue-500` |
| Use gold for rules and accents on ink or photos | Set gold text on white or blue |
| Add whitespace to separate ideas | Add borders, shadows, or ornaments |
| Write specific button labels | Write "Learn more" |
| Define loading, empty, and error states | Ship a spinner over a blank page |

## 12. Implementation reference

- Tokens and global styles: `src/index.css`
- Navbar / Footer: `src/components/Navbar.tsx`, `src/components/Footer.tsx`
- SEO and brand metadata: `src/components/SEO.tsx`, `src/lib/siteMeta.ts`
- Best composed inner page: `src/pages/ContactPage.tsx`
- Home hero and CTA: `src/components/Hero1.tsx`, `src/components/CTA.tsx`

## 13. Open decisions

Resolve these and delete this section:

1. **Two blues in the code:** the brand blue is `blue-500`, but text-bearing surfaces move to `blue-600` for contrast. This is a visible change on buttons and the footer. If you insist on `bg-blue-500` there, small white text fails AA. The fallback is 18px+ bold labels, which the compact uppercase style doesn't allow.
2. **Body font size:** raising body from 14px to 16px reflows existing pages. Audit them.
3. **Gold on light surfaces:** gold is restricted to decoration there. If the brand wants visible gold text on white, `gold-ink` is the only compliant option and reads bronze rather than gold.
4. **Gallery visuals:** section 6 is a proposal. Validate against the built screens.
5. **Performance budgets:** the numbers in section 9 are targets. Measure current pages before enforcing.