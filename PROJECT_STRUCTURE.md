# Project Structure

```
portfolio/
├── index.html                    # Meta / Open Graph tags, theme bootstrap (no flash), Google Analytics
├── public/
│   ├── favicon.svg, apple-touch-icon.png
│   ├── og-image.png              # 1200×630 link-preview image
│   ├── robots.txt, sitemap.xml
│   └── icons/                    # Self-hosted brand/tech icons (coloured-icons, MIT)
└── src/
    ├── main.tsx                  # Entry point, fonts and global CSS
    ├── App.tsx                   # Page layout: sidebar + (topbar, sections, footer), toast, palette
    ├── index.css                 # Tailwind, design tokens (light/dark), all motion, dialog styles
    ├── styles/icons.css          # .ci icon classes
    ├── constants/
    │   ├── data.ts               # ALL site content, in English + Vietnamese (edit here)
    │   ├── diagrams.ts           # Architecture diagram layouts per project
    │   └── scene.ts              # System drawing in About: captions, positions, wires
    ├── i18n/                     # Language context/provider, UI strings (ui.ts), types
    ├── assets/                   # Avatar, project screenshots, CV PDF
    ├── components/
    │   ├── layout/
    │   │   ├── Sidebar.tsx       # Profile card (sticky on desktop, compact header on mobile)
    │   │   ├── Topbar.tsx        # Sticky section nav with scroll-spy
    │   │   ├── CommandPalette.tsx, SearchButton.tsx # Ctrl+K quick search
    │   │   ├── ThemeToggle.tsx, LanguageToggle.tsx, iconButton.ts
    │   │   ├── ScrollProgress.tsx
    │   │   └── Footer.tsx
    │   ├── sections/             # About, Experience, Projects, Skills, Contact
    │   ├── figures/
    │   │   ├── SystemScene.tsx, SceneGlyph.tsx # Interactive drawing at the top of About
    │   │   └── ExamDayFigure.tsx # Before / after figure in Experience
    │   ├── projects/
    │   │   ├── ProjectDialog.tsx # Case study (previous / next, pull down to close on phones)
    │   │   ├── ProjectFlow.tsx   # One-line pipeline under a project's name
    │   │   └── StatusBadge.tsx
    │   └── ui/                   # Section, Timeline, Dialog, Segmented, SocialLinks, Toast,
    │                             # RichText, ArchitectureDiagram, card.ts
    ├── hooks/
    │   ├── useTheme.ts           # Shared theme state + circular reveal (View Transitions API)
    │   ├── useProjectRoute.ts    # Open project ↔ URL (/#projects/<slug>)
    │   ├── useActiveSection.ts   # Scroll-spy
    │   ├── usePill.ts            # Sliding highlight behind the selected tab
    │   └── useOnScreen.ts, useMediaQuery.ts, useClock.ts
    └── lib/
        ├── motion.ts             # Scroll reveal (class "reveal" + ref={reveal})
        ├── store.ts              # Tiny shared store; toast.ts and palette.ts use it
        ├── actions.ts            # Copy email
        └── scroll.ts             # Smooth scroll + URL hash
```

## Design tokens

Colours are CSS variables in `src/index.css` with one set per theme (`:root[data-theme="dark"]` / `[data-theme="light"]`). They are exposed to Tailwind as `bg-bg`, `bg-surface`, `bg-surface-2`, `border-line`, `text-fg`, `text-muted`, `text-subtle`, `text-accent`, `bg-accent-soft`, and so on. The palette is black / white with two colours that each have one job: navy (`--accent`) for anything interactive, current or working, and wine (`--wine`) for the problem, the "before" and what was rejected. `--field` / `--field-2` paint the solid navy areas (the drawing in About, the Contact card). To change the accent colour, edit `--accent` (and `--accent-hover`, `--accent-soft`, `--glow`) in both themes; buttons use `--cta` / `--cta-hover` / `--cta-fg`, so they can stay navy in the dark theme where the text accent is lighter.

## Fonts

Bricolage Grotesque for headings, Inter for body text, JetBrains Mono for diagram labels. They are bundled with the site through Fontsource (imported in `src/main.tsx`), so no request goes to Google Fonts.
