# Prethebha Muthukumaran — Portfolio

Personal portfolio of **Prethebha Muthukumaran** — AI/ML Engineer, MSc Artificial
Intelligence at THWS, Germany.

Single-page site with a glassmorphic dark theme, teal → emerald gradient accents
and an animated floating-orb background.

**Live:** https://prethebha-portfolio.vercel.app

Sections: Home · Education · Experience · Skills · Projects · Certifications ·
Contact.

## Stack

Plain HTML, CSS and vanilla JavaScript. **No framework, no build step** — the
files in this repo are exactly what the browser gets. Deploys to Vercel as a
static site.

## Structure

```
index.html            The whole page — nav, hero, education, experience,
                      skills, projects, contact. SVG icons live in one
                      <defs> sprite at the top and are referenced by <use>.
favicon.svg
vercel.json           Static config + asset cache headers
assets/
  style.css           Design system — all colours are HSL vars in :root
  main.js             Scroll-spy, reveal-on-scroll, mobile nav, scroll-to-top
  profile.jpg         Hero photo (640×640)
  Prethebha_Muthukumaran_CV.pdf   Linked by the Resume button
```

## Editing

**Colours** — every colour derives from the HSL triplets at the top of
`assets/style.css`. Change these two and the whole site re-themes, including
gradients, glows and orbs:

```css
:root {
  --primary: 173 66% 50%;  /* teal    #2dd4bf */
  --accent:  142 69% 58%;  /* emerald #4ade80 */
}
```

They are stored as bare `H S% L%` triplets (not `hsl(...)`) so the stylesheet can
compose alpha with `hsl(var(--primary) / 0.3)`.

**Adding a project** — copy an `<article class="glass-card card reveal">` block
inside the projects grid and edit the title, highlights and repo URL.

**Adding a nav section** — add `<section id="newid">`, then add a matching
`<a href="#newid" data-nav>` to *both* the desktop and mobile nav lists. The
scroll-spy picks it up automatically from `section[id]`.

**Nav breakpoint** — `.nav-links` (inline links) and `.nav-toggle` (hamburger)
must share the same `min-width` media query, currently `1040px`. If they diverge
there is a viewport range showing neither.

**Certificate tiers** — `.tier` is the teal "Elite" pill; `.tier-silver` is the
neutral metallic "Elite + Silver" pill. Courses below NPTEL's Elite threshold
carry no tier pill at all.

## Animations

| Animation | Where |
|---|---|
| `float` / `float-reverse` | 5 blurred gradient orbs per section, staggered durations and delays |
| `gradient-shift` | Gradient text (name, role, section labels) and the Resume button |
| `pulse` | Hero photo glow rings, availability status dot |
| `pulse-glow` | Scroll-to-top button |
| `shimmer` | Sweeping highlight across a card on hover |
| `slide-in-right` | Mobile nav opening |
| Reveal on scroll | `.reveal` + IntersectionObserver, staggered within each `[data-stagger]` grid |

All motion is disabled under `prefers-reduced-motion: reduce`, and `.reveal`
elements are shown immediately so nothing is hidden from users who opt out.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

Hosted on Vercel. Pushing to `main` triggers a deploy — no build command, the
static files are served directly.

## Credit

Layout and motion design adapted from
[pratik-nichite.vercel.app](https://pratik-nichite.vercel.app/); recoloured and
rewritten from scratch in vanilla HTML/CSS/JS.
