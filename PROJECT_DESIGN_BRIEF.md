# HEATIX Project Design Brief

## Project Snapshot

- Project folder: `heatix-home-v2.22`
- Source material folder: `heatix网站全部资料`
- Current positioning: high-end industrial technology brand website, not a traditional equipment catalog site.
- Benchmark references: Tesla, Apple, SKF, ABB, Siemens, TRUMPF-style industrial product storytelling.
- Current confirmed brand direction: precise, minimal, premium, international, engineering-led.

## Visual Direction

- Core palette: warm white, light gray, graphite gray, controlled HEATIX red accent.
- Layout language: generous whitespace, strong hierarchy, large immersive images, restrained motion.
- Texture: industrial precision rather than decorative technology effects.
- Avoid: crowded product-list layouts, generic carousel styling, overly commercial "learn more" repetition, heavy blue corporate templates.

## Current Site Notes

- `index.html` contains the home page and hash-routed subpages.
- Each home page "learn more" entry routes into a subpage.
- The home page welding solutions section contains 8 industry subpages:
  - Semiconductor: `solutions/semiconductor`
  - Biopharma: `solutions/biopharma`
  - Data Center: `solutions/datacenter`
  - New Energy: `solutions/newenergy`
  - Food & Beverage: `solutions/food`
  - Chemical: `solutions/chemical`
  - Medical Devices: `solutions/medical`
  - Aerospace: `solutions/aerospace`

## Current Task

Date: 2026-06-04

Scope: optimize only the home page welding solutions screen.

Problems to solve:

- The current 8-card horizontal layout feels cramped.
- The arrow controls look functional but not premium.
- The common expanding "learn more" button is not suitable for compact industry entries.

Recommended direction:

- Replace the cramped horizontal strip with a premium editorial industry matrix.
- Give the first two or three strategic industries more visual weight.
- Use image-led cards with deeper overlays, subtle metadata, and a lightweight text CTA such as "View solution ->".
- Use scroll only on mobile if needed; desktop should show the full set without forcing users into a carousel.
- Avoid changing other home sections and existing subpages in this pass.

## Implementation Guardrails

- Keep edits scoped to the solutions section in `index.html`, related CSS in `styles.css`, and only remove/update JS if the old scroll arrows are no longer used.
- Preserve all 8 route targets.
- Preserve bilingual `data-zh` / `data-en` attributes where visible text changes.
- Verify desktop and mobile visual layout after implementation.

## V2.20 Update

Folder: `heatix-home-v2.20`

Completed on 2026-06-04:

- Copied V2.19 into a new V2.20 project folder.
- Rebuilt the home page welding solutions section as a premium industry matrix.
- Replaced the cramped horizontal carousel with 2 featured industry cards plus 6 standard industry cards.
- Removed the old left/right scroll arrow controls from the section.
- Replaced repeated "learn more" style buttons with lightweight card CTAs:
  - Chinese: `查看方案 →`
  - English: `View Solution →`
- Preserved all 8 solution routes and hash-based navigation.
- Kept the change scoped to the home page solutions screen, related CSS, and obsolete scroll-arrow JS cleanup.

## V2.21 Update

Folder: `heatix-home-v2.21`

Completed on 2026-06-04:

- Copied V2.20 into a new V2.21 project folder.
- Added three top-level section pages:
  - Product Center: `products`
  - Solution Center: `solutions`
  - Service System: `services`
- Rebuilt the product navigation interaction as a full-width premium Mega Panel.
  - Product nav click enters `#/products`.
  - Product nav hover opens the Mega Panel.
  - Mega Panel includes 4 product platforms and 8 final product links.
- Added 8 final product detail routes:
  - `products/infrared/s63-standard`
  - `products/infrared/s63-pro`
  - `products/seamless/ultra-pure-piping`
  - `products/seamless/auto-fitting-alignment`
  - `products/manifold/multi-station`
  - `products/manifold/auto-joint-feeding`
  - `products/custom/special-machine`
  - `products/custom/line-integration`
- Replaced the old static subpage body experience with a V2.21 data-driven page system:
  - shared hero
  - metric band
  - image-led link cards
  - core capability blocks
  - delivery notes
  - related entries
  - footer CTA
- Re-rendered the 4 product platform pages, 8 final product pages, 8 solution pages, and 3 service pages through the new V2.21 system.
- Preserved the global header, footer, contact form, and hash-based deployment model.
- Added global contact-link handling so subpage CTAs scroll back to the home contact footer cleanly.

Verification:

- Desktop route checks passed for product, solution, service, and representative detail pages.
- Mobile width 390px checks passed for product overview and solution detail pages.
- No horizontal overflow detected in tested desktop/mobile routes.
- Browser console reported no page-level errors or warnings during checks.

## V2.22 Update

Folder: `heatix-home-v2.22`

Completed on 2026-06-04:

- Copied V2.21 into a new V2.22 project folder.
- Upgraded the global navigation:
  - Product, Solutions, and Services now share full-width Mega Panel behavior.
  - The Product panel keeps 4 product platforms and 8 final product links.
  - The Solutions panel shows 8 industry entries.
  - The Services panel shows 3 service stages plus the national service network.
- Replaced the old language toggle with the provided radio-style Chinese/English switch, adapted to the HEATIX navbar.
- Added a global navigation search box and static front-end search route:
  - `search`
  - Search supports current website content only, without a database.
  - Search checks bilingual page content.
- Added new pages:
  - Search results page: `search`
  - National service network: `services/network`
  - About page: `about`
- Built the national service network page using the supplied service reference content:
  - QR code and website link
  - Nanjing office and Chuzhou factory addresses
  - Sales representatives for Nanjing, Shanghai, Wuxi, Guangzhou, Suzhou
  - Technical support contact
  - Interactive abstract map pins and responsive contact cards
- Built the About page with replaceable placeholders for leadership and employee names.
- Restyled footer WeChat / QQ contact icons into a cleaner, more modern visual treatment.

Verification:

- Desktop checks passed for `products`, `solutions`, `services`, `services/network`, `about`, and `search?q=半导体`.
- Mobile width 390px check passed for `services/network`.
- No horizontal overflow detected in tested routes.
- Note: the in-app browser log retained older pre-fix error entries, but current route rendering and interaction checks passed after the fix.

## V2.23 Update

Folder: `heatix-home-v2.23`

Completed on 2026-06-04:

- Copied V2.22 into a new V2.23 project folder.
- Restored the Chinese/English language switch to a flag-backed active slider style matching the supplied target image direction.
- Moved the national service network from Services into the Contact navigation:
  - Primary route: `contact`
  - Legacy-compatible route: `services/network`
  - Services overview and Services Mega Panel now show only pre-sales, delivery, and after-sales.
- Rebuilt the contact/service network page with:
  - Nanjing office and Chuzhou factory information.
  - Sales representatives for Nanjing, Shanghai, Wuxi, Guangzhou, and Suzhou.
  - Technical support contact.
  - China-shaped dot map, external city callouts, and hover cards with preview image/address/contact.
- Replaced footer WeChat, QQ, and Email icons with the user-provided SVG files:
  - `assets/contact/wechat.svg`
  - `assets/contact/qq.svg`
  - `assets/contact/email.svg`
- Adjusted subpage `#contact` behavior:
  - Home still scrolls to the home contact footer.
  - Subpages scroll to the current subpage footer CTA instead of returning to the homepage.
- Rebuilt the About page hero so first-screen title and copy are immediately visible.
- Reworked the Team & People section into photo-placeholder cards for later real staff photos/names.
- Replaced the repeated three-column subpage information grids with Brain.space-inspired editorial image/text sections:
  - large typography
  - generous whitespace
  - image pairing
  - offset supporting paragraphs
  - no boxed tri-grid layout

Verification notes:

- JS files parsed successfully via dynamic import; browser-only globals stopped execution as expected outside the browser.
- Full browser route verification should cover `contact`, `services`, `about`, `solutions/newenergy`, `products/infrared/s63-standard`, and `search?q=南京`.

## V2.29 Update

Folder: `heatix-home-v2.28` (in-place upgrade)

Completed on 2026-06-09:

- Replaced the V2.28 `#products` section (4 vertical `.split` rows) with a Brain.space-inspired eco-scroll layout.
  - **Section**: `height: 100vh` — one screen, pinned via GSAP ScrollTrigger.
  - **Layout**: `flex` row — left editorial panel + 4 product cards, the entire row translates horizontally.
  - **Scroll hijack**: `pin: true` + `scrub: 1` — page locks on this section while scroll wheel drives the horizontal slide. Virtual scroll distance equals the total horizontal overflow.
  - **Left panel**: Section eyebrow ("产品大类"), large italic heading ("感受工业技术与美学的碰撞"), description, existing learn-more button (→ `#/products`). Slides left together with cards.
  - **Cards**: 4 cards (infrared / seamless / manifold / custom), `clamp(380px,30vw,480px)` wide — larger and more immersive. Light cream background, fine border, 22px radius. Large italic numbering (01–04), red eyebrow tag, product title, description, compact arrow CTA.
  - **Progress bar**: Red fill bar at section bottom, width driven by scroll progress (0% → 100%).
  - **Background**: Warm white gradient (`#f7f7f4 → #f1f0eb`) with subtle animated radial gradient blobs (red + blue, low opacity).
  - **Mobile**: Collapses to vertical grid stack; GSAP disabled, no pin, no progress bar.
  - **Fallback**: If GSAP CDN fails, section displays as static vertical layout.
- Added GSAP 3.12.5 + ScrollTrigger via CDN to `<head>`.
- Preserved all existing SPA routing, bilingual support, and hero-to-products scroll jump behavior.

## V2.41 Update

Folder: heatix-home-v2.41

Completed on 2026-06-12:

- Copied V2.40 into a new V2.41 project folder.
- Transformed the four eco-scroll product cards into a premium frosted glass (毛玻璃) treatment:
  - Reduced background opacity from .84 to .32, letting the background photo and fluid aurora show through clearly.
  - Increased backdrop blur from 18px to 24px with saturate(1.25) for a smooth, color-rich glass surface.
  - Changed border from dark rgba(18,20,22,.09) to light rgba(255,255,255,.50) for a true glass-edge highlight.
  - Added inset box-shadow top highlight (inset 0 1px 0) for a realistic top-lit glass edge.
  - Added ::before pseudo-element with a subtle gradient highlight spanning the card top edge.
  - Hover state: background rises to .40, shadow deepens, border brightens — card lifts with a more substantial glass presence.
- Background layers (eco-bg-photo + eco-fluid-bg) kept unchanged; the blur now reveals them through the cards.
- All eight route targets, bilingual attributes, and responsive breakpoints preserved.

