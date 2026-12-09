# Vardan Desai · Interactive Valley Portfolio

An interactive, pixel-art 3D portfolio built with Three.js. Scroll to walk a farmer
down a valley lane; each building is a chapter of the resume. A **Journal** holds the
full portfolio for anyone who wants to skip the walk.

| Building | Section |
|---|---|
| 🏡 Farmhouse | About Me |
| 🌱 Skill Field | Technical Skills |
| 🏚️ Work Barn | Experience & Activities |
| 💎 Greenhouse | Projects |
| 🏫 Schoolhouse | Education |
| 🏆 Trophy Hall | Achievements |
| 📬 Mail Pier | Contact |

## Live site

https://404vardan.github.io/portfolio/ (once GitHub Pages is enabled)

## Run locally

It is a static site with no build step. Serve the folder with any static server, e.g.

```bash
npx serve .
# or
python -m http.server 8080
```

## Structure

```
index.html        markup (HUD, panel, journal, canvas)
css/styles.css    styles
js/data.js        all portfolio content (edit this)
js/main.js        UI + Three.js world
assets/           images (project screenshots) and resume PDF
```

## Roadmap

- [x] Project structure
- [x] All portfolio content (about, skills, experience, projects, education, achievements)
- [ ] Contact email, LinkedIn and resume PDF
- [ ] Kala screenshots and case study
- [ ] 3D world polish, accessibility and performance pass

## Note on Kala

Kala ERP is proprietary. This portfolio shows only product-level descriptions and
screenshots; no source code, schemas or credentials are published here.
