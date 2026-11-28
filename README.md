# Portfolio — Blender Artist & Filmmaker

A static, dependency-free portfolio for a 3D / VFX artist, built from the visual
language of the reference films: crushed blacks, teal-green shadow against amber
practicals, letterboxed frames, slow camera movement and a constant 16mm grain.

## Running it

No build step, no dependencies.

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser. Deploy by uploading the folder to any
static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

Live: https://onsundevelopers-prog.github.io/portfolioforfilms/ — GitHub Pages, deployed from the `main` branch.

## Structure

```
index.html            Hero, statement, selected work, about, contact form
work/
  project-01.html     Horror short          — full production breakdown
  project-02.html     Character lookdev     — full production breakdown
  project-03.html     Production design     — full production breakdown
  project-04.html     Environment           — full production breakdown
css/style.css         Design system + all layout
js/main.js            Nav, scroll reveals, scroll-spy, lightbox
assets/img/           Optimised WebP stills
favicon.svg
```

## What to replace

Everything below is a labelled placeholder — no project, credit or client has
been invented:

1. **Name** — search for `Your Name` in `index.html` and all four pages, and
   update `<title>` / `og:title` too.
2. **Contact details** — `onsundevelopers@gmail.com` and `942-288-6181` are
   already set in the contact section, the mobile menu and the footer of all
   five pages. Search for them if either ever changes.
3. **Location** — `[ City, Country ]` in the About section.
4. **Social links** — footer links currently point to `#`.
5. **Stills** — drop your own images into `assets/img/` and update the `src`
   paths. Current placeholders are marked in the captions
   ("Placeholder still", "Placeholder portrait").
6. **Case studies** — each page has seven sections (idea, final render, behind
   the scenes, viewport, modelling/wireframe, VFX, credits). Replace the text,
   swap the `[ Collaborator ]` credits, and fill the dashed `.ph` blocks with
   real screenshots by replacing them with a `.cs-media` figure.
7. **Project naming** — rename `Project Title 01–04`, and optionally rename the
   files in `work/` (then update the links in `index.html` and the
   "Next chapter" links at the bottom of each page).

To add a real screenshot where a dashed placeholder sits, replace:

```html
<div class="ph ph--viewport">
  <span class="ph__mark"></span>
  <p class="ph__label">Blender viewport — screenshot here</p>
  <p class="ph__spec">Solid / material preview</p>
</div>
```

with:

```html
<figure class="cs-figure">
  <button class="cs-media cs-media--wide" type="button" data-lightbox>
    <img src="../assets/img/viewport-01.webp" width="1600" height="864"
         loading="lazy" decoding="async" alt="Blender viewport of the kitchen scene">
  </button>
  <figcaption class="mono"><span>Viewport</span><span>Solid mode</span></figcaption>
</figure>
```

## Contact form

The contact section holds a real form (name, email, project type, brief) that
posts to **FormSubmit**, a hosted form-to-email endpoint, so an inquiry arrives
in the inbox without the visitor's mail app ever opening:

```
POST https://formsubmit.co/ajax/onsundevelopers@gmail.com
```

`js/main.js` sends the fields as JSON and reports the result inline under the
button. The form's own `action="https://formsubmit.co/onsundevelopers@gmail.com"`
covers visitors without JavaScript. No server, no database, no API key — the
site stores nothing.

**One-time activation:** the first submission sends a confirmation email to
`onsundevelopers@gmail.com`; click the "Activate Form" link in it once and every
later submission is delivered. Until then the page notices the activation reply
and falls back to opening the visitor's mail app.

To switch providers, change `ENDPOINT` in `js/main.js` and the form `action`,
then swap the FormSubmit hidden fields (`_template`, `_captcha`) for whatever the
new service requires (Formspree needs a form id, Web3Forms an access key).

## Media notes

- Images are WebP at ~1200–2000px wide, 60–180 KB each. Keep new images in that
  range; `width` / `height` attributes are set so the layout doesn't shift.
- The hero still is preloaded and uses a 1000w / 2000w `srcset`.
- Grain, vignette and letterboxing are pure CSS — no video files, no libraries.
- To rebuild stills with the same grade:
  `ffmpeg -i input.jpg -vf "eq=contrast=1.05:gamma=1.14:saturation=0.92,colorbalance=rs=-0.05:bs=0.06:rh=0.05:bh=-0.05,vignette=PI/6,noise=alls=6:allf=t" -quality 82 out.webp`

## Accessibility & motion

- Skip link, focus-visible outlines, semantic landmarks and labelled nav.
- Reduced-motion preference disables the hero push-in, grain animation, reveals
  and smooth scrolling.
- Body text and captions are set at 7:1+ contrast on the near-black background.
