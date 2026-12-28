# Nguyễn Hoàng Anh (Ryan) — Portfolio

Personal portfolio of **Nguyễn Hoàng Anh (Ryan)**, Software Engineer.

🔗 **Live:** https://hanhdev.vercel.app

![Preview](public/og-image.png)

## Features

- **Open, minimal layout:** a full first screen with the name rising word by word, one line about the work and an animated AI core on a faint dot grid with a light that follows the mouse; below it, About, Experience, Projects, Skills and Contact sit straight on the page under large titles
- **Floating topbar** with scroll-spy highlighting: transparent on the first screen, then it turns to glass and the profile (photo + name) folds into it. Every section has a shareable link (`/#projects`), and so does every project (`/#projects/papers`)
- **About:** one sentence, four kinds of work as short rows with keywords, and the interactive system drawing: point at a part (rate limit, database, vector search…) to read what I did there
- **Experience:** four figures that count up as they scroll in, then each role as a row; each area of work opens its details on click, including the before / after figure of the exam-week incident
- **Projects as a deck:** on wide screens each card sticks and the next one slides over it, the one underneath shrinking and dimming; every card shows its architecture drawing
- **Quick search** (`Ctrl+K` / `⌘K`): jump to a section, open a project, copy the email, download the CV, switch theme or language
- **English / Vietnamese:** EN/VI switch in the topbar (in the profile card on mobile); defaults to the browser language and remembers the choice
- **Light / dark theme:** the toggle reveals the new theme as a growing circle; follows the OS setting on first visit and remembers the choice
- **Projects:** one row per project with its pipeline; the case study (Problem → Solution → Architecture → Highlights → Next steps) opens in a dialog with an interactive architecture diagram. `←` / `→` move between projects, Back or `Esc` closes, and on phones it is a sheet you can pull down
- **Skills with evidence:** pick a technology to see which job or project used it
- **Motion:** a short opening sequence, section titles that rise word by word, cards that glide in, inertia scrolling for mouse and trackpad ([Lenis](https://github.com/darkroomengineering/lenis); phones keep their own scrolling), all in plain CSS and native browser APIs (View Transitions, `<dialog>`, IntersectionObserver, scroll-driven animations where supported). Everything respects `prefers-reduced-motion`
- **Responsive:** on mobile the layout stacks, the deck becomes a plain list, and the CV, links and email stay one tap away
- **SEO / sharing:** Open Graph + Twitter card image, canonical URL, `robots.txt`, `sitemap.xml`

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Lenis · react-icons · Fontsource · Google Analytics · Vercel

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

Pushing to `main` deploys to Vercel automatically.

## Editing content

Almost all content lives in [`src/constants/data.ts`](src/constants/data.ts). Text that visitors read is written in both languages:

```ts
title: { en: 'Badminton', vi: 'Cầu lông' },
```

Names, tech labels and URLs are plain strings. Interface labels (buttons, headings) are in [`src/i18n/ui.ts`](src/i18n/ui.ts).

| What | Where in `data.ts` |
|---|---|
| Name, role, email, location, social links, CV | `personalInfo` |
| Line under the name, About sentence | `about.tagline`, `about.short` (`about.intro`, `about.bio` are kept for longer text) |
| "What I'm doing" rows (title + `keys`) | `services` |
| Figures at the top of Experience | `stats` |
| Work experience (hidden while empty; `groups` fold open on click) | `experience` |
| Education | `education` |
| Projects (`slug` = link, `flow` = pipeline under the name, `status`, `roadmap`) | `projects` |
| Architecture diagrams | `src/constants/diagrams.ts` |
| System drawing in About (captions, positions) | `src/constants/scene.ts` |
| Tech stack (grouped, `primary` = highlighted) | `techStack`, `techGroups` |
| Interests | `interests` |

Images and the CV PDF are in `src/assets/`. Replace a file with one of the same name, or update its import at the top of `data.ts`. The site uses the `.webp` versions; `me.jpg` and `img_SmartDocAI.png` are the originals.

In experience bullets, `**double asterisks**` mark the few words worth catching when skimming.

### Adding an experience entry

```ts
export const experience: ExperienceItem[] = [
  {
    company: 'Company name',
    role: { en: 'Software Engineer Intern', vi: 'Thực tập sinh Kỹ sư phần mềm' },
    period: { en: 'Sep 2026 – Present', vi: 'Tháng 9/2026 – Hiện tại' },
    location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
    highlights: [
      { en: 'What you built or improved', vi: 'Bạn đã xây dựng / cải thiện gì' },
    ],
    tech: ['Java', 'Spring Boot'],
  },
];
```

### Icons

Brand and technology icons are self-hosted SVGs in `public/icons/`, from [coloured-icons](https://github.com/dheereshag/coloured-icons) (MIT). They are used as `<i className="ci ci-java ci-xl" />`. To add one, copy its logo into `public/icons/` and add a rule to [`src/styles/icons.css`](src/styles/icons.css).

## Project structure

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md).
