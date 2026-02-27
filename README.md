# grainops-portfolio

Casey W. — Operations Systems Designer portfolio site.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Network Graph:** D3.js
- **Animation:** Framer Motion (available for enhancement)
- **Deployment:** Vercel

## Pages

| Route | Description |
|---|---|
| `/` | Hero, vocabulary preview, pricing tiers |
| `/method` | Cascade network graph (D3), vocabulary definitions, delivery phases |
| `/cases` | Case study cards (Relay + Arden & Co.), expandable with before/after slider |
| `/dashboard` | Interactive dashboard with company toggle, 4 chart panels |
| `/deck` | Horizontal pitch deck, arrow key + swipe navigation |
| `/start` | Contact page with two paths (call or intake form) |

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

### Option A: Vercel (Recommended)

1. Push to GitHub:
   ```bash
   cd ~/dev/portfolio-site
   git init
   git add .
   git commit -m "Initial commit: Ops OS portfolio site v4"
   git remote add origin git@github.com:beautynoticer/portfolio-site.git
   git push -u origin main
   ```

2. Connect to Vercel:
   - Go to vercel.com → New Project
   - Import the `portfolio-site` repo
   - Framework preset: Next.js (auto-detected)
   - Deploy

3. Add custom domain:
   - In Vercel project settings → Domains
   - Add your domain (e.g., grainops.co)
   - Update DNS as instructed

### Option B: Manual

```bash
npm run build
npm start
```

## Customization

### Brand Tokens
All colors, fonts, and vocabulary are centralized in `src/lib/tokens.js`.

### Case Study Data
Dashboard data, case study content, and pitch deck slides are in `src/lib/data.js`.

### Adding Real Links
Replace placeholder `href="#"` in:
- `src/app/start/page.jsx` — Calendly link, intake form link, social links
- `src/components/Navigation.jsx` — no changes needed

## Font Dependencies

Fraunces and Inter are loaded from Google Fonts via `globals.css`. No self-hosting required for initial launch. For performance optimization, consider self-hosting via `next/font` later.

## SEO

- Metadata configured in `layout.jsx` (global) and per-page `metadata` exports
- Semantic HTML structure
- Mobile responsive
- All text content is crawlable (no client-side-only rendering for critical content)

## File Structure

```
src/
├── app/
│   ├── layout.jsx          # Root layout + metadata
│   ├── page.jsx             # Home
│   ├── globals.css          # Global styles + fonts
│   ├── method/page.jsx      # Method + cascade graph
│   ├── cases/page.jsx       # Case studies
│   ├── dashboard/page.jsx   # Interactive dashboard
│   ├── deck/page.jsx        # Pitch deck
│   └── start/page.jsx       # Contact
├── components/
│   ├── Navigation.jsx       # Sticky nav
│   ├── TopoPattern.jsx      # Topographic backgrounds
│   └── CascadeGraph.jsx     # D3 network graph
└── lib/
    ├── tokens.js            # Brand tokens + vocabulary
    └── data.js              # Case study + dashboard data
```
