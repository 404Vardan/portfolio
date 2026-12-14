<div align="center">

# 🌾 Vardan Desai: Valley Portfolio

**AI/ML Engineering Student · Exploring Generative AI, Agentic AI & Software Development**

B.Tech CSE (AI & ML) · Woxsen University, Hyderabad

![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

**[▶ Play it live](https://404vardan.github.io/portfolio/)**

</div>

![Valley Portfolio: the farmhouse opens and the About panel appears](assets/images/preview.png)

---

My resume, rebuilt as a small pixel-art world. Scroll and a farmer walks out of the
farmhouse and down a valley lane. Each building along the way is one chapter of who I am
and what I've built. The day passes as you go, from 6 am sunrise to a firefly-lit night
at the pier.

Short on time? Open the **📖 Journal**: it has the whole portfolio on one page.

## 🗺️ The Valley

| | Building | What's inside |
|---|---|---|
| 🏡 | **Farmhouse** | About me |
| 🌱 | **Skill Field** | Technical skills: one crop row per category |
| 🏚️ | **Work Barn** | Experience & activities |
| 💎 | **Greenhouse** | Projects: one glowing crystal per project |
| 🏫 | **Schoolhouse** | Education |
| 🏆 | **Trophy Hall** | Achievements |
| 📬 | **Mail Pier** | Contact |

## ✨ Highlights

- **Scroll-driven 3D journey.** The character, camera and day/night cycle all follow your scroll.
- **Built from code.** Every tree, building, chicken and cloud shadow is generated procedurally in Three.js; there are no 3D model files.
- **Pixel-art rendering.** The scene renders at low resolution and is upscaled for a crisp retro look.
- **Data-driven world.** Crops, crystals and trophies are generated from the portfolio content.
- **Accessible shortcuts.** Use the hotbar or keys to jump anywhere, plus a full-text journal and a reduced-motion setting.
- **Works on phones.** On mobile, the info panels become bottom sheets.
- **Shareable sections.** Every building has its own link, such as `#projects` or `#contact`.
- **Works everywhere.** Without 3D support the panels still follow your scroll, and without JavaScript a short summary appears.

## 🎮 Controls

| Input | Action |
|---|---|
| Scroll / swipe | Walk through the valley |
| `1` – `7` or hotbar | Jump to a building |
| `J` | Open / close the journal |
| `Esc` | Close the journal |

### 🔗 Direct links

`#about` · `#skills` · `#experience` · `#projects` · `#education` · `#achievements` · `#contact`

For example: <https://404vardan.github.io/portfolio/#projects>

## 💎 Featured Projects

**Kala ERP** · *Flagship · Full-stack / ERP*
An ERP platform for the Indian textile industry that brings inventory, accounting, sales
and manufacturing workflows into one system for traders, wholesalers and manufacturers.
React · TypeScript · Supabase · PostgreSQL · Role-based access control
<sub>Proprietary: source code is private.</sub>

**JanDrishti** · *AI / Google Technologies*
A collaborative AI initiative exploring speech-to-text and AI-powered applications on
Google's ecosystem, built at GDG Build with AI, Indore.
Google Gemini · Speech-to-Text · Cloud Run · BigQuery · Google Maps

**Valley Portfolio** · *Creative Web Development*
This repository.

## 🚀 Run Locally

No build step and no dependencies: it's a static site.

```bash
git clone https://github.com/404Vardan/portfolio.git
cd portfolio
npx serve .
```

## ✏️ Editing content

All text lives in `js/data.js`. The world updates itself to match: one soil row per skill
category and one crop per technology, one crystal per project, and one trophy per achievement.

## 📁 Structure

```
├── index.html        page shell: HUD, panels, journal
├── css/styles.css    pixel-art UI styling
├── js/data.js        all portfolio content
├── js/main.js        UI logic + Three.js world
└── assets/images/    preview image for README and link previews
```

## 📬 Contact

**GitHub:** [@404Vardan](https://github.com/404Vardan)

---

<div align="center"><sub>Built by Vardan Desai · Hyderabad, India</sub></div>
