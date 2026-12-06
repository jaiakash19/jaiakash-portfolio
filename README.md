# Jaiakash D. | Cybersecurity Portfolio

A fast, responsive, dark-themed personal portfolio built with plain HTML, CSS and JavaScript. No frameworks, no build step.

**Sections:** Hero (typing effect + terminal card) · About · Skills · Projects · Certifications and interests · Contact

## Features

- Animated node-network background (IoT / cyber feel)
- Typing effect, scroll-reveal animations, scroll progress bar
- Project cards with a cursor spotlight effect
- Fully responsive with a mobile menu
- Respects `prefers-reduced-motion`
- SEO and social meta tags, inline SVG favicon

## Project structure

```
.
├── index.html   # content and structure
├── style.css    # design system and layout
├── script.js    # interactions and background animation
└── README.md
```

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Put it on GitHub and go live

1. Create a new **public** repository on GitHub (for a free personal URL, name it `jaiakash19.github.io`).
2. In this folder, run:

```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/jaiakash19/<repo-name>.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
4. Your site will be live in about a minute at `https://jaiakash19.github.io/` (or `/<repo-name>/`).

## Customize

- **GitHub link:** in `index.html`, replace `https://github.com/` (the link with `id="ghLink"`) with your profile URL.
- **Projects:** add a repo link inside a project card once your code is public.
- **Colors:** edit the CSS variables at the top of `style.css` (`--accent`, `--accent-2`, `--bg`).
- **Typing lines:** edit the `phrases` array in `script.js`.

## License

MIT. Feel free to reuse the structure; replace the content with your own.
