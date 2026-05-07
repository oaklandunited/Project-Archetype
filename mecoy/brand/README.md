# Mecoy Brand Assets

## Files

| File | Purpose | Notes |
|---|---|---|
| `mark.svg` | Master M monogram | 100×100 viewBox, scales to any size |
| `favicon.svg` | Browser tab icon | 64×64, heavier stroke for small sizes |
| `apple-touch-icon.svg` | iOS home screen icon | 180×180, off-white M on Deep Navy |
| `logo-navy.svg` | Primary wordmark | Use on light backgrounds |
| `logo-offwhite.svg` | Reversed wordmark | Use on dark backgrounds (footer, CTAs) |
| `og-default.svg` | Sitewide social share fallback | 1200×630 |
| `site.webmanifest` | PWA / mobile manifest | Drop into site root |

## Production prep

These SVGs use `<text>` elements referencing Playfair Display and Inter via web fonts.
For production stability — especially in PDFs, email clients, and systems without
the brand fonts installed — **convert all text to outlined paths** in Illustrator
or Figma before final deployment.

### Workflow

1. Open each `*-logo*.svg` and `og-default.svg` in Illustrator (File → Open) or
   Figma (drag the file in).
2. Select all text → **Type → Create Outlines** (Illustrator) or
   **Object → Outline Stroke** (Figma).
3. Export as SVG (Optimized) — File → Export → Export As → SVG.
4. Replace the source files in this directory with the outlined versions.

## PNG generation

For favicons + Apple touch icons in PNG format, run the SVGs through
[realfavicongenerator.net](https://realfavicongenerator.net) using `apple-touch-icon.svg`
or `mark.svg` as the source. It produces:

- `favicon.ico` (multi-size legacy)
- `favicon-16.png`, `favicon-32.png`
- `apple-touch-icon.png` (180×180)
- `android-chrome-192.png`, `android-chrome-512.png`
- `mstile-150.png`
- `safari-pinned-tab.svg` (single-color SVG mask)

Drop the generated assets into `mecoy-child/assets/images/` and reference them
from the `<head>` (Yoast SEO or a small `wp_head` filter handles this automatically
once they're uploaded).

## Open Graph

Per-page OG images:

- **Homepage** → uses `og-default.png`
- **Case Studies** → Yoast pulls the Featured Image (1200×630 ideal)
- **Insights posts** → same as case studies
- **Static pages** → set per page in Yoast → Social tab

For per-case-study branded OGs (with the primary metric overlaid), template
`og-default.svg` in Figma and export per case study, or wire up Bannerbear/Cloudinary
to generate them dynamically on save.

## Logo specs

- **Minimum width on screen:** 96px
- **Minimum width in print:** 24mm
- **Clear space:** 1× the height of the "M" on all sides
- **Do not:** stretch, recolor outside the palette, add drop shadows, place on
  busy photographic backgrounds without a scrim
