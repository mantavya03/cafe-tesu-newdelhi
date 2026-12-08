# Café Tesu — Adchini, New Delhi

A responsive editorial website for **Café Tesu** (`4, Essex Farms, Vijay Mandal Enclave, Sri Aurobindo Marg, Adchini, New Delhi 110016`), recreated from the visual architecture, typography, color system, and interaction rhythm of [ballenacabo.com](https://ballenacabo.com/) using verified Café Tesu photography, menu items, prices, and venue details.

---

## 1. Design Specification (Derived from Reference Analysis)

### Layout & Section Sequence
The homepage reproduces the 8-section editorial flow and footer structure of Ballena Cabo:
1. **Floating Header (`FloatingHeader.tsx`)**: Centered fixed bar (`top: 13px`, `600px` max width on desktop, `50px` height) with smoked-glass backdrop (`rgba(3, 9, 13, 0.25)` + `backdrop-filter: blur(12px)`), left bordered `Reserve` link, centered condensed wordmark (`CAFÉ TESU`), and right 3-line menu toggle. Expands an attached `#FFFDFD` dropdown card with primary navigation links and an inset venue banner.
2. **Hero (`100vh`)**: Full-bleed dining room photograph over `#000000` with subtle top/bottom editorial scrims, left-aligned uppercase `<h1>` (`~68px` desktop, `0.9` line-height), and masked word-by-word reveal.
3. **Full-Bleed Editorial Feature (`100vh`)**: Architectural plaster-arch interior backdrop with top-left kicker + `<h2>` and bottom-right narrative + circular arrow CTA linking to `#/about`.
4. **50/50 Menu Split (`900px`)**: Left full-bleed dish photography paired with a solid `#C2644F` terracotta panel containing top-left `Menu` kicker + headline and bottom-left copy + circular arrow CTA linking to `#/menu`.
5. **Full-Bleed Visual Rest Frame (`900px`)**: Edge-to-edge culinary detail photograph (`block-full-image`) separating the warm terracotta split from the cream editorial section.
6. **Asymmetric Content Intro (`#F8F2E5`)**: 4/8 column split with kicker on the left and uppercase statement, indented prose, and solid `#03090D` circular arrow CTA on the right.
7. **Horizontal Experience Carousel (`#F8F2E5`)**: Tall rounded cards (`453×567px` desktop aspect, 3-up desktop / 1-up mobile) with top titles, bottom captions, and a centered pill controller (`← | progress bar | →`).
8. **About Media Intro (`#F9FBF3`)**: Top row kicker + headline (`About`), bottom row portrait culinary photography + story copy + circular CTA.
9. **Location Card Feature (`900px`)**: Full-bleed backdrop with a centered `#779580` sage-green card displaying hours, verified phone numbers, and Adchini address (`#/location` & Google Maps).
10. **Editorial Footer (`#F8F2E5`)**: Upper 2-column grid (left portrait photo + reservation invitation + Reserve CTA; right Navigation & Visit/Contact columns) above a monumental condensed `CAFÉ TESU` wordmark and micro-bar.

### Typography
- **Display & Headings**: `Montserrat` (Google Fonts, uppercase, weight `400`, tight line-height `0.90–0.98`, tracking `0.02em–0.04em`), chosen as a clean geometric sans alternative to *Sweet Sans Pro*.
- **Wordmark**: `Barlow Condensed` (weight `500`, uppercase, tight tracking).
- **Body & Micro-Copy**: `DM Sans` (`15px–16px` body prose, `12px–13px` uppercase labels).

### Color System
| Token | Hex | Usage |
| :--- | :--- | :--- |
| Cream Surface | `#F8F2E5` | Intro section, carousel backdrop, footer |
| Warm Ivory | `#F9FBF3` | About media intro surface |
| Card White | `#FFFDFD` | Header navigation overlay, menu cards |
| Deep Ink | `#03090D` | Primary dark text, solid buttons, header glass tint |
| Terracotta | `#C2644F` | Menu split feature panel |
| Sage Green | `#779580` | Contact & Location card |

### Animations & Responsiveness
- Masked word-by-word heading reveals (`StaggerHeadline`) and subtle scroll-triggered fade transitions (`EditorialFade`) powered by `motion`, respecting `prefers-reduced-motion`.
- Circular arrow buttons scale `1 -> 1.08` and shift inner arrow on hover.
- Breakpoints adapt grids from desktop (`1024px+` / `1440px`) down to single-column mobile (`390px`) with full-width header pill and horizontal scroll prevention.

---

## 2. Verified vs. Missing / Manual-Upload Checklist

### Verified Sources Used
- **District Listing** (`https://www.district.in/dining/ncr/cafe-tesu-adchini-new-delhi`): Verified address, GPS coordinates (`28.5440293, 77.2013083`), daily hours (`8:00 AM to 11:59 PM`), phone numbers (`+91 98737 04704`, `+91 99994 56700`), cuisine (`Continental, Asian`), cost for two (`₹1,200`), rating breakdown (`4.5` across `3,218` ratings), Essex Farms history (`since 1965`, Dhruv Goyle), coffee/tea/kombucha partners (Devi coffee, Gungegri Estate Blend, Kaffa Cerrado, Anandini teas, Atmosphere Kombucha), 7 authentic venue/food photographs, and 16 official menu pages (`Food` pages 1–8, `Beverages` pages 1–7, `Bar` page 1).

### Missing / Unverified Items Requiring Manual Upload
- **Instagram (`https://www.instagram.com/cafetesu/`)**: Redirected to Instagram's login gate during unauthenticated inspection; curated Instagram feed photos and Reels could not be scraped directly.
- **Bar Menu Pages 2–4**: Page 1 of the Bar menu (House Cocktails) was retrieved and transcribed; remaining Bar menu pages (spirits, wines, beers) were not captured in the public first-page carousel and should be added manually if full bar pricing is needed.
- **Outdoor Terrace & Exterior Night Photography**: Not present in the verified District photo set; upload high-res landscape exterior/terrace photographs to `src/assets/photos/` if desired.
- **Official Vector Brand Logo (`SVG`)**: The site renders the typographic wordmark `CAFÉ TESU`; replace with the official brand mark `.svg` if provided by the client.

---

## 3. Local Development & GitHub Pages Deployment

### Run Locally
```bash
npm install
npm run dev
```
The app runs at `http://localhost:3000` and uses hash routing (`#/`, `#/menu`, `#/gallery`, `#/location`, `#/about`) with `base: './'` in `vite.config.ts` so static hosting never returns 404 on refresh.

### Verify Build & Tests
```bash
npx --yes tsx --test src/utils/cafeLogic.test.ts
npm run lint
npm run build
```

### Deploy to GitHub Pages
1. Create a new repository on GitHub and push this codebase:
   ```bash
   git init
   git add .
   git commit -m "Initial Café Tesu website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. In your GitHub repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow automatically installs dependencies, runs unit tests and lint, executes `npm run build`, and deploys `dist/` to GitHub Pages on every push to `main`.

---

## 4. Testing Checklist
- [x] **Unit Tests**: Hash route parsing, menu group/category/dietary/search filtering, and carousel index/progress bounds (`src/utils/cafeLogic.test.ts`).
- [x] **Type Check & Production Build**: `tsc --noEmit` and `vite build` emit relative `./assets/*` bundles in `dist/`.
- [x] **Desktop (`1440×900`) & Mobile (`390×844`) Visuals**: Zero horizontal overflow, all 7 Café Tesu images loaded (`naturalWidth > 0`), verified typography and color contrast.
- [x] **Interactive Flows**: Header menu overlay open/close, carousel prev/next controls, `#/menu` category/dietary/search filtering, `#/gallery` lightbox open/close, external links (`Reserve` -> District, `Get Directions` -> Google Maps, `Instagram` -> `@cafetesu`, `tel:` phone links).
