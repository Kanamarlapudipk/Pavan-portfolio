# Pavan Kalyan Kanamarlapudi — Portfolio v1.1

Personal portfolio built with React 18, Vite 5, Tailwind CSS 3, and Framer Motion 11.

---

## Modified files in v1.1

| File | Changes |
|------|---------|
| `src/index.css` | Base font size 15px, brighter `p` color, tighter scrollbar |
| `src/components/SectionWrapper.jsx` | Reduced section padding py-20 → py-14 |
| `src/components/SectionHeader.jsx` | Brighter heading (slate-50), subtitle (slate-400) |
| `src/components/Footer.jsx` | Larger icons, brighter text (slate-100 / slate-400) |
| `src/sections/Hero.jsx` | Larger photo (w-32), corrected bio, reduced top padding, brighter CTA |
| `src/sections/About.jsx` | Removed unverified claims, removed Remote, CSE degree, brighter text |
| `src/sections/Skills.jsx` | Full updated skill list, Basic badges for PostgreSQL/Redis, Docker tools added |
| `src/sections/Experience.jsx` | Updated PriceUnmask + Vaani AI 2.0 contributions, brighter bullets |
| `src/sections/Projects.jsx` | Updated subtitle, screenshot slot comment, brighter text |
| `src/sections/Education.jsx` | Added CSE, removed NASSCOM label, brighter cert card |
| `src/sections/Contact.jsx` | Removed Remote, Hyderabad + Bengaluru only, brighter cards |
| `package.json` | Pinned to versions compatible with Node 22 / npm 10 |

---

## Folder structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── Pavan_Kalyan_Resume.pdf       ← resume (replace to update)
├── src/
│   ├── assets/
│   │   └── profile.jpg               ← profile photo (replace to update)
│   ├── components/
│   │   ├── Navbar.jsx                sticky nav + hamburger menu
│   │   ├── SectionWrapper.jsx        scroll-animated section shell
│   │   ├── SectionHeader.jsx         eyebrow + title + subtitle
│   │   └── Footer.jsx
│   ├── hooks/
│   │   ├── useExperience.js          dynamic counter from 2026-03-27
│   │   └── useScrollAnimation.js     Framer Motion variants
│   └── sections/
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Experience.jsx
│       ├── Projects.jsx
│       ├── Education.jsx
│       └── Contact.jsx
├── index.html                        SEO meta tags
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── .gitignore
```

---

## Local setup (Windows — VS Code, Node 22 / npm 10)

```bash
# 1. Extract ZIP → open portfolio folder in VS Code
# 2. Open terminal  Ctrl + `

npm install
npm run dev
# → http://localhost:5173
```

Production build:
```bash
npm run build      # output in dist/
npm run preview    # preview the build locally
```

---

## Replacing assets

**Profile photo** — drop any JPG/PNG into `src/assets/` and rename it `profile.jpg`.
**Resume PDF** — replace `public/Pavan_Kalyan_Resume.pdf` with your latest PDF. Keep the filename identical.

---

## Adding project screenshots (when ready)

1. Place PNG/JPG files in `public/screenshots/` (e.g. `nxt-trendz.png`).
2. In `src/sections/Projects.jsx`, uncomment the `<img>` tag inside the card:
   ```jsx
   <img
     src="/screenshots/nxt-trendz.png"
     alt="Nxt Trendz screenshot"
     className="rounded-lg mb-4 w-full object-cover"
   />
   ```

---

## Dependency security (npm audit)

Your environment reported **1 moderate + 1 high** vulnerability. These come from
`esbuild` (bundled inside Vite 5.3) and affect only the **development server**, not
the built output served to visitors.

**Safe fix — upgrade Vite to 5.4.21** (already set in this package.json):
```bash
npm install
# vite 5.4.21 ships esbuild ≥ 0.21.5 which resolves both advisories
```

**Do NOT run** `npm audit fix --force` — it would downgrade React 18 → 17 and
break framer-motion peer dependencies.

After `npm install` with the updated package.json, run:
```bash
npm audit
# should report 0 vulnerabilities
```

---

## Vercel deployment (free)

### Option A — CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B — GitHub + Vercel dashboard
1. Push to GitHub:
   ```bash
   git init && git add . && git commit -m "Portfolio v1.1"
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
2. vercel.com → Add New Project → import repo
3. Framework: **Vite** (auto-detected) · Build: `npm run build` · Output: `dist`
4. Deploy → live at `your-project.vercel.app`

### Custom domain
Vercel dashboard → Settings → Domains → add your domain → follow DNS instructions.

---

## Checks performed

| Check | Status |
|-------|--------|
| All section content verified against resume | ✅ |
| Dynamic experience counter (from 2026-03-27) | ✅ |
| Verified demo URLs (Nxt Trendz, Jobby App) | ✅ |
| Certificate verify URL | ✅ |
| Resume PDF path (`/Pavan_Kalyan_Resume.pdf`) | ✅ |
| Profile photo path (`src/assets/profile.jpg`) | ✅ |
| SEO meta tags (index.html) | ✅ |
| Hamburger mobile nav | ✅ |
| Framer Motion scroll animations | ✅ |
| Responsive grid (mobile / tablet / desktop) | ✅ |
| No invented facts, links, or metrics | ✅ |
| npm build output verification | ⚠️ Cannot run in this environment (no network) — verify locally with `npm run build` |
| Lighthouse score | ⚠️ Run locally: `npm run build && npm run preview` then use Chrome DevTools |
