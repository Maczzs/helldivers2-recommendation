# CLAUDE.md — Helldivers 2 Recommendation Page

## Project overview
A single-page promotional/review website recommending **Helldivers 2** (Arrowhead Game Studios,
published by Sony Interactive Entertainment, released 8 Feb 2024 — PS5, PC, Xbox Series X|S).
Built for a 60-minute workshop and hosted as a static site on GitHub Pages or Cloudflare Pages.

**Content rules**
- Only verified facts (official PlayStation/Steam pages, Sony Store Thailand, Steam system requirements).
- Prices (THB 1,290 Standard / THB 1,990 Super Citizen) can change — keep the "check store" note.
- Reviews shown are real Steam reviews, credited with hours played. Never invent quotes or ratings.
- No official key art or logos — the hero image is an original SVG (`assets/hero.svg`).

## Tech stack
- Semantic HTML5 + plain CSS (custom properties) + vanilla JS. **No build step, no dependencies.**
- Google Fonts: Oswald (headings), Inter (body) with system-font fallbacks.

## File structure
```
/
├── index.html        # all 7 sections + sticky navbar
├── css/style.css     # design tokens, layout, responsive rules
├── js/main.js        # active-nav highlighting, footer year
├── assets/hero.svg   # original hero illustration
├── CLAUDE.md
├── README.md
└── .gitignore
```
All paths are **relative** (`css/style.css`, `assets/hero.svg`) — never start with `/`,
so the site works under a GitHub Pages subpath like `/<repo-name>/`.

## Sections (exact order — Contact always last)
| # | Nav label | ID         | Content |
|---|-----------|------------|---------|
| 1 | Image     | `#image`   | Hero visual, caption, recommendation hook |
| 2 | Details   | `#details` | Fact cards, editions & prices, PC system requirements |
| 3 | Pros      | `#pros`    | Strengths |
| 4 | Cons      | `#cons`    | Limitations / who should skip |
| 5 | Review    | `#review`  | Verdict, impression, best-for/skip-if, player quotes |
| 6 | Buy       | `#buy`     | Per-platform purchase steps + official links |
| 7 | Contact   | `#contact` | Contact links (final section on the page) |

## Smooth scroll
- `html { scroll-behavior: smooth; scroll-padding-top: var(--header-offset); }`
- `section { scroll-margin-top: var(--header-offset); }` so the sticky header never covers headings.
- Disabled under `prefers-reduced-motion: reduce`.
- Active link: `IntersectionObserver` in `js/main.js` adds `.is-active` + `aria-current="true"`.

## Design tokens (`:root` in css/style.css)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0D0E10` | page background |
| `--surface` | `#1A1C21` | cards, navbar |
| `--surface-2` | `#23262C` | table stripes, hover |
| `--text` | `#F1F1EE` | body text |
| `--muted` | `#A3A8AE` | captions |
| `--accent` | `#F5C518` | links, active nav, CTAs, focus ring |
| `--pro` | `#5BC27A` | pros markers |
| `--con` | `#E5534B` | cons markers |
| `--header-h` | `64px` | navbar height |
| `--header-offset` | `80px` | scroll offset |
| `--radius` | `6px` | cards |
| spacing | `--s1`…`--s8` (4px → 64px) | 8px-based scale |

Breakpoint: `720px` (cards stack, nav becomes horizontally scrollable).

## Local preview
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Testing checklist
- Each nav link scrolls smoothly to its section; heading fully visible below the navbar.
- Section order 1→7, Contact last.
- 375px (mobile) and 1280px (desktop) layouts clean, no horizontal page scroll.
- DevTools console: zero errors; Network: no 404s.
- Keyboard: Tab shows yellow focus ring; "Skip to content" link works.

## Deployment
- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / `(root)`.
  URL: `https://<username>.github.io/<repo-name>/`
- **Cloudflare Pages:** connect repo, framework preset *None*, build command empty, output dir `/`.
  URL: `https://<project>.pages.dev/`
