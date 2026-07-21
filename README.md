# Ritesh Kumar Singh — Portfolio

A single-page personal portfolio built with **React + Vite + TypeScript + Tailwind CSS**, using a
**shadcn/ui**-style component layer and **Framer Motion** for scroll-in animations. Dark theme by
default with a light mode toggle, glassmorphism cards, gradient accents, and smooth in-page
scrolling between sections.

## Tech stack

- [Vite](https://vitejs.dev/) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with CSS-variable theming (dark/light)
- Hand-rolled shadcn/ui-style primitives (`src/components/ui`) on top of Radix UI
- [Framer Motion](https://www.framer.com/motion/) for reveal/typing animations
- [lucide-react](https://lucide.dev/) icons
- [Sonner](https://sonner.emilkowal.ski/) for toast notifications

## Project structure

```
portfolio/
├── public/                 # static assets served as-is (favicon, robots.txt, resume.pdf, og-image.png)
├── src/
│   ├── components/
│   │   ├── ui/              # button, card, badge, input, textarea, label, tooltip, progress, sonner...
│   │   ├── Navbar.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── SectionReveal.tsx  # shared scroll-in-view animation wrapper
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Achievements.tsx
│   │   ├── Education.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── portfolio-data.ts  # ALL editable content lives here
│   ├── hooks/
│   │   ├── use-theme.tsx
│   │   ├── use-mobile.tsx
│   │   ├── use-active-section.ts
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.ts
├── vite.config.ts
├── vercel.json
└── package.json
```

## Editing content

Everything you'd want to change day-to-day — name, tagline, experience, projects, skills,
achievements, education, contact links — lives in **`src/data/portfolio-data.ts`**. Update that
file and every section re-renders automatically; you don't need to touch component code.

Two assets referenced by the site are **not** included and should be dropped into `public/`:

- `public/resume.pdf` — linked from the Hero "Download Resume" button
- `public/og-image.png` — 1200×630 social preview image used in Open Graph / Twitter meta tags

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:8080`.

## Building for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The static output is generated in `dist/`.

## Deploying to Vercel

**Option A — CLI**

```bash
npm install -g vercel
vercel --prod
```

**Option B — GitHub import**

1. Push this project to a GitHub repository.
2. In the [Vercel dashboard](https://vercel.com/new), import the repository.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory
   `dist` — both auto-detected, no config changes needed.
4. Deploy.

`vercel.json` already includes an SPA rewrite rule so client-side routing (if you add any later)
won't 404 on refresh.

## Customizing the theme

Colors are defined as CSS variables in `src/index.css` (`:root` for dark, `.light` for the light
override) and mapped into Tailwind in `tailwind.config.ts`. Change `--primary`, `--accent-teal`,
`--accent-blue`, `--accent-violet` there to re-theme the whole site.
