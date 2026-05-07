# Mecoy Communications — Site Build Package

Complete WordPress + Elementor build kit for **Mecoy Communications**:
a custom child theme, brand asset system, Elementor design tokens,
sandbox content, and operational documentation.

## What's in this package

```
mecoy/
├── mecoy-child/           ← The WordPress child theme (zip this for upload)
│   ├── style.css
│   ├── functions.php
│   ├── README.md
│   └── inc/               ← Modular PHP — CPTs, ACF, shortcodes, analytics
│
├── kit/                   ← Elementor Site Settings export
│   ├── mecoy-kit.json     ← Import via Elementor → Tools → Import / Export Kit
│   └── README.md
│
├── sandbox/               ← Demo content
│   ├── mecoy-sandbox.xml  ← WXR import — pages, case studies, posts, team
│   └── README.md
│
├── brand/                 ← Brand asset SVG sources
│   ├── mark.svg           ← M monogram (master)
│   ├── favicon.svg        ← Browser tab favicon
│   ├── apple-touch-icon.svg
│   ├── logo-navy.svg      ← Primary wordmark (light bg)
│   ├── logo-offwhite.svg  ← Reversed wordmark (dark bg)
│   ├── og-default.svg     ← 1200×630 social share fallback
│   ├── site.webmanifest   ← PWA / mobile manifest
│   └── README.md
│
├── docs/
│   ├── HANDOFF.md         ← One-page summary for the internal team
│   ├── DEPLOYMENT.md      ← Full WP-CLI bootstrap + migration + QA checklist
│   └── ANALYTICS.md       ← GA4 / GTM event spec + Looker dashboards
│
└── README.md              ← This file
```

## Quick start

### 1. Theme

```bash
cd mecoy/
zip -r mecoy-child.zip mecoy-child/
```

Then in WordPress: **Appearance → Themes → Add New → Upload Theme** → activate.

(Hello Elementor must be installed as the parent first — `wp theme install hello-elementor`.)

### 2. Brand kit

WordPress admin → **Elementor → Tools → Import / Export Kit** → upload
`kit/mecoy-kit.json` → tick Site Settings → Import.

### 3. Sandbox content

WordPress admin → **Tools → Import → WordPress** → upload
`sandbox/mecoy-sandbox.xml`. Theme must be active first.

### 4. Logo + favicon

- Set Custom Logo: Customizer → Site Identity → upload `brand/logo-navy.svg`
- Generate full favicon set from `brand/favicon.svg` via
  [realfavicongenerator.net](https://realfavicongenerator.net) → upload PNGs
  to `wp-content/themes/mecoy-child/assets/images/`
- Set Site Icon: Customizer → Site Identity → Site Icon

## What you still need to build

This package ships the **structural skeleton** — code, schemas, design tokens,
and content. Visual templates need to be built once in Elementor's Theme
Builder using the layout specs in `docs/HANDOFF.md`:

- [ ] Mecoy Header (sticky, logo + nav + CTA)
- [ ] Mecoy Footer (4-column + bottom bar)
- [ ] Mecoy Single Case Study (Hero + Metric Banner + Narrative + Related)
- [ ] Mecoy Results Hub Archive (Loop Grid + Sector Filter)
- [ ] Mecoy Case Study Card (Loop Item)
- [ ] Mecoy Single Insight + Insights Archive
- [ ] Homepage (Hero + Logo Strip + Pillars + Featured + Testimonial + CTA)
- [ ] Contact page + form widget configuration

Once built, export to `templates/` (a folder you create) and version-control
them so they re-import cleanly across environments.

## Stack at a glance

| Layer | Choice |
|---|---|
| CMS | WordPress 6.0+ |
| Parent theme | Hello Elementor |
| Page builder | Elementor + Elementor Pro |
| Custom data | Advanced Custom Fields Pro |
| SEO | Yoast SEO |
| Mail delivery | WP Mail SMTP |
| Analytics | GA4 + Google Tag Manager |
| Caching | LiteSpeed Cache or WP Rocket |
| Security | Wordfence or Solid Security |
| Hosting | Any modern WP host (Kinsta, WP Engine, Pressable, RunCloud, etc.) |

## Brand essentials

- **Display font:** Playfair Display (600 / 500)
- **Body font:** Inter (400 / 500)
- **Primary color:** Deep Navy `#1A2B3C`
- **Background:** Off-White `#F7F5F1`
- **Voice:** Editorial, plain, specific, confident — never agency-speak

Full brand details in `mecoy-child/style.css` and `kit/mecoy-kit.json`.

## License

GPL v2 or later (matching WordPress).

## Credits

Built on [Hello Elementor](https://elementor.com/hello-theme/) by Elementor.
Customizations by Mecoy Communications.
