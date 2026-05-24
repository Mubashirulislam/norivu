# Norivu — Website

Modern, bilingual (DE/EN) website for Norivu Korean Restaurant, Bonn-Friesdorf.

## Tech Stack
- **Next.js 14** (App Router)
- **Plain CSS** (no Tailwind/CSS-in-JS)
- **Vercel** deployment

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub → Vercel
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repo
4. Framework is auto-detected as Next.js
5. Click **Deploy**

## Pages
| Route | Page |
|---|---|
| `/` | Home / Hero |
| `/menu` | Full menu (tabbed: Food / Drinks / Wine / Cocktails) |
| `/mittagsmenu` | Lunch menu |
| `/about` | About / Story |
| `/contact` | Contact & map |
| `/reservations` | Reservations |

## Structure
```
app/
  layout.js         ← Root layout, metadata, JSON-LD schema
  globals.css       ← All styles
  page.js           ← Homepage
  menu/             ← Full menu
  mittagsmenu/      ← Lunch menu
  about/
  contact/
  reservations/
components/
  Nav.js            ← Nav with DE/EN toggle + mobile menu
  Footer.js
  MenuItem.js       ← Reusable menu item with allergen tags
  AllergenLegend.js ← Full allergen + additive key
  FadeIn.js         ← Scroll-triggered fade animation
lib/
  lang.js           ← Language context (DE/EN)
  translations.js   ← All UI strings in DE + EN
  menuData.js       ← Complete menu data with allergens
```

## SEO
- Meta title/description per page
- JSON-LD structured data (Restaurant schema) in root layout
- Canonical URLs
- Open Graph + Twitter cards
- Semantic HTML (nav, main, footer, section, h1–h3, role/aria)
- Skip-to-content link for accessibility
