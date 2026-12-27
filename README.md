# Ritesh Kumar Singh — Portfolio

A single-page personal portfolio built with **React + Vite + TypeScript + Tailwind CSS**, using a
**shadcn/ui**-style component layer and **three.js** for the two 3D scenes. The theme is parcels,
because both main projects are about them: a conveyor circles the portrait and counts packages, jobs
are cartons with shipping labels, and skills sit on a rack. The whole page sits on a circuit board,
generated in `src/lib/board.ts` and shared by the page background and the 3D floor. Dark theme by
default with a light toggle.

## Tech stack

- [Vite](https://vitejs.dev/) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with CSS-variable theming (dark/light)
- Hand-rolled shadcn/ui-style primitives (`src/components/ui`) on top of Radix UI
- [Framer Motion](https://www.framer.com/motion/) for the nav and chart animations
- [three.js](https://threejs.org/) for the 3D scenes, loaded after the page is readable
- [lucide-react](https://lucide.dev/) icons
- [Sonner](https://sonner.emilkowal.ski/) for toast notifications

## Project structure

```
portfolio/
├── public/                 # static assets served as-is (portrait, favicon, resume.pdf, og-image.png)
├── src/
│   ├── components/
│   │   ├── ui/              # button, card, badge, input, textarea, label, tooltip, progress, sonner...
│   │   ├── Navbar.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Education.tsx      # education + achievements
│   │   ├── BoardBackground.tsx # circuit board behind every section, copper line that follows scroll
│   │   ├── SectionHeading.tsx # section title with a row of chips
│   │   ├── LiquidGlass.tsx    # refracting glass used by the nav bar
│   │   ├── TruckFigure.tsx    # "98 of 99" as a 3D truckload
│   │   ├── Carton.tsx         # cardboard box with a shipping label
│   │   ├── FindingChart.tsx   # bar chart for project findings
│   │   ├── BlinkDiagram.tsx   # liveness-check illustration
│   │   ├── SocialLinks.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── scene/                # three.js: conveyor (hero), truck, shared stage and materials
│   ├── data/
│   │   └── portfolio-data.ts  # ALL editable content lives here
│   ├── hooks/
│   │   ├── use-theme.tsx
│   │   ├── use-mobile.tsx
│   │   ├── use-active-section.ts
│   │   └── use-toast.ts
│   ├── lib/
│   │   ├── board.ts           # circuit board layout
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

Assets in `public/` to replace when they change:

- `public/resume.pdf`: linked from the "Resume" buttons
- `public/portrait-round.jpg`: square 880×880 photo, shown in the round medallion
- `public/og-image.png`: 1200×630 social preview image used in Open Graph / Twitter meta tags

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
override) and mapped into Tailwind in `tailwind.config.ts`. `--trace` colors the circuit board,
`--copper*` the line that follows the scroll, `--kraft*` the cardboard faces, and `--mark` /
`--mark-neutral` the charts. The 3D floor has its own colors in `src/scene/conveyor-scene.ts`, and
the other 3D colors are in `src/scene/materials.ts`.

### Keeping it readable in forced dark modes

Some phone browsers (Samsung Internet, for example) recolor pages in their dark mode, even pages that
are already dark. They invert colors inside SVG images and turn light gray text dark. So:

- Put text on a `.panel` (a solid sheet), never directly on the circuit board.
- Use `.soft` for secondary text instead of a gray color.
- Draw dark shapes with CSS, not with SVG fills.
