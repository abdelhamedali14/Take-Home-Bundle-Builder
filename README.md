# Bundle Builder

A multi-step **bundle builder** for a home-security system, with a live review
panel beside it. Built as a data-driven React prototype: a 4-step accordion on
the left assembles the system; a summary on the right recalculates in real time.

---

## Quick start

Requires **Node 18+** and npm.

```bash
npm install     # install dependencies
npm run dev     # start Vite dev server → http://localhost:5173
```

Other scripts:

```bash
npm run build     # type-check (tsc --noEmit) + production build to dist/
npm run preview   # serve the production build locally
npm run typecheck # type-check only
```

It builds and runs from a clean clone — no environment variables, no backend.

---

## Tech stack

| Concern        | Choice                                        |
| -------------- | --------------------------------------------- |
| Framework      | React 18 + TypeScript                         |
| Build tool     | Vite 5                                         |
| State          | Zustand (one small store)                     |
| Styling        | Tailwind CSS, themed from CSS design tokens    |
| Data           | Local JSON catalog (`src/data/products.json`) |
| Persistence    | `localStorage`                                |

No component library — the UI primitives (stepper, price, badge, toast) are
hand-built to match the design.

---

## How it's put together

### Data-driven, not hardcoded

Everything the builder renders comes from a single JSON catalog,
[`src/data/products.json`](src/data/products.json): the four steps, and every
product with its pricing, variants, category, and seed quantity. No per-product
markup lives in components — [`ProductCard`](src/components/builder/ProductCard.tsx)
and the review rows are generic and render whatever the catalog describes. The
initial state is seeded from each product's `defaultQuantity`, so the app loads
looking exactly like the design (pre-populated cameras, sensors, accessory, and
plan).

All UI copy is centralised in [`src/i18n/en.json`](src/i18n/en.json); product
names/descriptions stay in the catalog.

### State & the variant model

A single Zustand store
([`src/store/useBuilderStore.ts`](src/store/useBuilderStore.ts)) holds a flat
`quantities` map keyed by a **selection key**:

- variant-less product → `productId`
- product with variants → `productId::variantId`

That keying is what keeps **each colour's quantity independent**. The card's
stepper is bound to the *active* variant's key, so switching Red → Blue shows
Blue's count while Red's is untouched — and the review panel lists every variant
with a count above zero as its own line
([`selectors.ts` → `buildLineItems`](src/store/selectors.ts)).

Because both the card stepper and the review-row stepper mutate the same keyed
entry, they stay **in sync** for free — there is one source of truth, not two
mirrored values. The "N selected" header counts *distinct products* with any
quantity in that step. Totals separate one-time hardware from the monthly plan,
and derive the pre-discount / final / savings figures.

### Persistence — autosave + "Save my system for later"

Every change is **autosaved to `localStorage` as you build** — change a
quantity or switch a colour and the configuration is persisted immediately, so
a page reload or a return visit always restores the system exactly as you left
it (quantities + which variant was active per product). The **Save my system
for later** link remains as an explicit confirmation affordance: clicking it
fires a toast and the link flips to ✓ **System saved**.

Beyond the happy path, the load step is defensive
([`reconcile()`](src/store/useBuilderStore.ts)):

- the payload is **versioned** (`{ version, quantities, activeVariant }`); a
  missing, corrupt, or wrong-version blob is ignored and the app falls back to
  catalog defaults instead of crashing;
- saved entries are **reconciled against the current catalog** — quantities or
  variants for products that no longer exist are dropped, values are clamped, and
  required minimums (the Sense Hub can't go below 1) are re-asserted;
- quantities are rebuilt from the saved payload rather than merged with defaults,
  so an item you deliberately removed **stays** removed.

The Save link also reflects state: once saved and unchanged it shows a
✓ **System saved**; make a change and it returns to **Save my system for later**,
so it's always clear whether your current system is stored.

### Responsiveness

Desktop matches the Figma; below that the layout reflows to stay usable down to a
phone — the two columns stack, the product grid drops from five-across to two to
one, and cards switch between vertical and horizontal arrangements at the
in-between breakpoints. All from Tailwind responsive utilities; no JS.

### Initial loader

[`PageLoader`](src/components/ui/PageLoader.tsx) is a full-screen spinner
rendered by [`App`](src/App.tsx) in place of the builder while the page's
`load` event hasn't fired yet (fonts, images, and other resources still
in flight) — so the first thing users see is a brand-styled loading state
instead of a blank/partial layout. It flips off via a `load` listener
(skipped if `document.readyState` is already `"complete"`) and the real UI
takes over with no extra dependencies or route changes involved.

### Theming

Colours, radii, shadows, and fonts are CSS variables in
[`src/styles/tokens.css`](src/styles/tokens.css); Tailwind's theme maps onto
them ([`tailwind.config.ts`](tailwind.config.ts)). Re-skinning is a matter of
editing token values in one file.

---

## Project structure

```
src/
  assets/          ALL static assets, bundled + fingerprinted by Vite
    fonts/         Gilroy (the three licensed weights actually used)
    icons/         step icons (camera, shield-check, sensor, keypad)
    images/        product imagery + placeholder
  data/            products.json (catalog) + typed accessors, asset resolver
  store/           Zustand store + derived selectors (line items, totals)
  components/
    builder/       accordion, step header, product card, variant selector
    review/        review panel, line rows, totals/bottom panel, save & checkout
    ui/            stepper, price, badge, toast, page loader primitives
    layout/        two-column shell
  i18n/            UI copy + a tiny {token} formatter
  styles/          tokens, fonts, Tailwind entry
  types/           domain types
```

There is intentionally **no `public/` directory** — every asset lives in
`src/assets/` and is resolved through `src/data/assets.ts`, so there is exactly
one asset tree. `dist/` is disposable build output (`npm run build` recreates
it) and stays untracked.

---

## Decisions, tradeoffs & known gaps

- **Checkout** is a placeholder, as allowed — it fires a confirmation toast with
  the order total; there's nowhere to route to in a prototype.
- **Autosave + explicit Save.** Every mutation persists immediately so
  configure → leave → return always restores the system, even without clicking
  the link; the Save link stays as the design's explicit confirmation (✓ System
  saved). The accordion's open step is treated as ephemeral UI and always opens
  on Step 1, per the spec, so it isn't persisted.
- **Fonts.** Gilroy is licensed and self-hosted from `src/assets/fonts/*.ttf`
  (bundled by Vite). Only Light / Medium / ExtraBold weights were available, so
  the design's 400–700 range is mapped onto those three; the exact SemiBold isn't
  present. Missing fonts degrade gracefully to `system-ui`.
- **Missing product image.** No image asset was provided for *Wyze Cam
  Floodlight v2*, so its card falls back to a generic placeholder via
  [`resolveImage()`](src/data/assets.ts). Drop a
  `Wyze Cam Floodlight v2.png` into `src/assets/images/` and it renders with no
  code change.
- **Styling fidelity** is approximated from the reference screenshots; the token
  values in `tokens.css` are the single place to reconcile against exact Figma
  values.
