# The Doomsday Protocol

A personal digital identity by Utkarsh Raj. Built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

**Live site:** https://utkarshraj.app

## Run it

**On a Mac:** double-click `Start website.command`. It installs what's needed the first time, then opens the site in your browser. Close its window to stop.

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev      # local site with live reload
npm run build    # finished site, written to dist/
npm run preview  # check the finished site locally
```

## Edit your content

Everything you'll want to change is in `src/data/`:

| File | What it holds |
| --- | --- |
| `site.js` | Name, headline, email, GitHub, LinkedIn, resume, availability |
| `about.js` | Photo, introduction, areas you're developing |
| `skills.js` | Skills by category |
| `projects.js` | Projects. Copy the example block at the top to add one |
| `experience.js` | Club roles, internships and work |
| `education.js` | Degree, graduation year, CGPA, coursework |
| `achievements.js` | Certifications, hackathons and awards |

Colours and fonts are at the top of `src/index.css`.

- **Photos:** the hero cut-out is `src/assets/utkarsh-hero.webp` and the event photo is `aupf-2026.webp`. Replace a file to change it. The hero cut-out needs a transparent background.
- **Resume:** put `resume.pdf` in `public/`, then set `resume: 'resume.pdf'` in `site.js`.
- **Project screenshots:** save them in `src/assets/` and import them in `projects.js`. WebP or JPG around 1400 px wide keeps the site fast.

## Content notes

- **Projects:** clicking a card opens the full view (`src/components/ProjectDetails.jsx`). `highlights` and `flow` in `src/data/projects.js` fill "Under the hood". Add a `demo` link and a "Live demo" button appears.
- **Skills:** add `level: 'Proficient'`, `'Working knowledge'` or `'Currently learning'` to a skill to show it.
- **Portrait:** replace `src/assets/utkarsh-portrait.webp` (4:5). The academic facts are in `src/data/about.js`.
- **Search and sharing text:** in `index.html`. The sitemap is `public/sitemap.xml`.

- **Section pictures:** Arsenal, Missions, Timeline, Background and Intelligence use `scene-*.webp` in `src/assets/` through `src/components/Backdrop.jsx`. `strength` sets how bright each one is, from 0 to 1.

## Animations

- **UR mark:** drawn in `src/components/Monogram.jsx`, used in the menu and in `Seal.jsx`.
- **Window lettering:** the giant words in the city and on the command room screen are in `src/components/WindowType.jsx`. Change the city's words with `skylineWords` in `src/data/site.js`. The screen uses your shorter skill names.
- **Background words, seal, word strip and tilting card:** `GhostWord.jsx`, `Seal.jsx`, `Marquee.jsx` and `Tilt.jsx` in `src/components/`.
- **Shared effects** (picture wipes, decoding labels, word-by-word text, card light): `src/components/Motion.jsx`.

Everything decorative switches off for visitors whose device asks for reduced motion.

## Contact form

The form works in one of two ways:

1. **Form service (best).** Create a form at Formspree, Getform or similar. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to the address they give you, for example `https://formspree.io/f/abc123`.
2. **Email only.** Set `email` in `site.js`. The form then opens the visitor's email app with the message filled in.

With neither set, the form says plainly that nothing was sent. It never shows a false success.

## Before you go live

1. Fill in `src/data/`.
2. Set `showPlaceholders: false` in `site.js`. Every unfinished item disappears.
3. The site address in `index.html` is set to `https://utkarshraj.app`. Change it there if you move to another domain.

## Deploy on Vercel

1. Sign in at vercel.com with GitHub and choose **Add New > Project**.
2. Import the repository. Vercel reads `vercel.json`, so the build settings are already right.
3. If you use a form service, add `VITE_FORM_ENDPOINT` under **Environment Variables**.
4. Press **Deploy**. Every later push to `main` updates the site.

## Artwork

The city scenes in `src/assets/` were rendered for this site. They use no film, game or comic artwork, logos or characters.
