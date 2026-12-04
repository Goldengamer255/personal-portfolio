# Tanush | Personal Portfolio

My personal portfolio site: a dark, dark, forest-green single page that shows my projects, skills, experience and interests. It is built with React, Vite and Tailwind CSS.

**Live site:** https://goldengamer255.github.io/personal-portfolio/

## What's on the page

- **Hero:** a short introduction, links to my projects and contact details, and my availability for internships and graduate roles.
- **Toolbox:** the languages, web frameworks and tools I work with.
- **Featured work:** 11 projects each with a screenshot or illustration, filterable by category (Web, Backend, Systems, AI).
- **Experience and education:** a timeline of my degree and work history.
- **Beyond code:** hobbies and interests outside of software.
- **Contact:** email, GitHub and LinkedIn.

## Features

- Responsive layout that works from phones to wide desktop screens.
- Project filters that update the grid instantly, with an empty state for categories with no projects.
- Scroll-reveal animations and a navigation bar that highlights the section you are reading.
- Accessibility basics: a skip link, visible keyboard focus styles, semantic HTML, `aria-pressed` on the filter buttons, and `prefers-reduced-motion` support that switches the animations off.
- Hand-built SVG illustrations for every project, so the images stay sharp at any size and are tiny to load.
- Link preview tags (Open Graph) and a favicon.

## Tech

| Area | Choice |
| --- | --- |
| UI | React |
| Build tool | Vite |
| Styling | Tailwind CSS, plus custom CSS for the existing design |
| Motion | Motion (including scroll-linked effects), GSAP ScrollTrigger, two React Bits components and a custom pixel cursor trail |
| Behaviour | React hooks (`IntersectionObserver` for reveals and nav highlighting, state for the project filters) |
| Fonts | Schibsted Grotesk, with JetBrains Mono for the tech badges, loaded from Google Fonts |
| Hosting | GitHub Pages, deployed by GitHub Actions |

## Project structure

```
personal-portfolio/
├── index.html          # Page shell and meta tags
├── public/             # Portrait, favicon, link preview and project illustrations
└── src/
    ├── App.jsx         # Order of the page sections
    ├── components/     # One file per section
    ├── data/           # Text for projects, skills, experience and so on
    ├── hooks/          # Scroll reveal and nav highlighting
    ├── index.css       # Tailwind setup and colour names
    └── styles.css      # Design tokens, layout and components
```

## Run it locally

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev
# then open the address it prints
```

## Customising

- **Colours:** edit the custom properties at the top of `src/styles.css`.
- **Projects:** add an entry to `src/data/projects.js` and its SVG to `public/images/projects/`. The `tags` list controls which filters it appears under.
- **Link preview:** the `og:url` and `og:image` tags in `index.html` use the GitHub Pages address.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it. In the repository's **Settings**, then **Pages**, the source must be **GitHub Actions**.

## A note on the projects

Most of the projects shown are university coursework. Their source code is kept private to respect academic integrity rules, so those cards describe the work rather than link to a repository. I am happy to walk through any of them in an interview.

## Contact

- Email: tanush.panu@gmail.com
- GitHub: [Goldengamer255](https://github.com/Goldengamer255)
- LinkedIn: [Profile](https://www.linkedin.com/in/tanush-panuganti-09126b2b0)

## Credits

- Portrait: my own photo.
- Project illustrations: drawn as SVG for this site.
- Fonts: [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), both open source via Google Fonts.
