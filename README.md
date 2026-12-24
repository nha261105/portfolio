# Nguyễn Hoàng Anh (Ryan) — Portfolio

Personal portfolio of **Nguyễn Hoàng Anh (Ryan)**, Software Engineer.

🔗 **Live:** https://hanhdev.vercel.app

![Preview](public/og-image.png)

## Features

- **Sidebar + scrolling layout:** sticky profile card on the left; About, Experience, Projects, Skills and Contact sections scroll on the right
- **Interactive system drawing** at the top of About: point at a part (rate limit, database, vector search…) to read what I did there
- **Before / after figure** in Experience: the exam-week incident and the slow permission check, drawn before and after the fix
- **Sticky topbar** with scroll-spy highlighting; every section has a shareable link (`/#projects`), and so does every project (`/#projects/papers`)
- **Quick search** (`Ctrl+K` / `⌘K`): jump to a section, open a project, copy the email, download the CV, switch theme or language
- **English / Vietnamese:** EN/VI switch in the topbar (in the profile card on mobile); defaults to the browser language and remembers the choice
- **Light / dark theme:** the toggle reveals the new theme as a growing circle; follows the OS setting on first visit and remembers the choice
- **Projects:** one row per project with its pipeline; the case study (Problem → Solution → Architecture → Highlights → Next steps) opens in a dialog with an interactive architecture diagram. `←` / `→` move between projects, Back or `Esc` closes, and on phones it is a sheet you can pull down
- **Skills with evidence:** pick a technology to see which job or project used it
- **Motion:** plain CSS and native browser APIs (View Transitions, `<dialog>`, IntersectionObserver), no animation library. Everything respects `prefers-reduced-motion`
- **Responsive:** on mobile the layout stacks and the CV, links and email stay one tap away
- **SEO / sharing:** Open Graph + Twitter card image, canonical URL, `robots.txt`, `sitemap.xml`

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · react-icons · Fontsource · Google Analytics · Vercel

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
| About text | `about.intro`, `about.bio` |
| "What I'm doing" cards | `services` |
| Work experience timeline (hidden while empty) | `experience` |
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
