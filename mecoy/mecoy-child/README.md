# Mecoy Child Theme

Hello Elementor child theme for **Mecoy Communications**. Token-driven design
system, dynamic Case Study CPT, ACF integration, and analytics hooks.

## Requirements

- WordPress 6.0+
- PHP 7.4+ (8.1+ recommended)
- [Hello Elementor](https://wordpress.org/themes/hello-elementor/) (parent theme)
- [Elementor](https://wordpress.org/plugins/elementor/) + Elementor Pro
- [Advanced Custom Fields](https://www.advancedcustomfields.com/) (Pro for Repeater field)

## Install

1. Upload this `mecoy-child` directory to `wp-content/themes/`.
2. Activate **Hello Elementor** first (parent), then activate **Mecoy
   Communications** (child) in Appearance → Themes.
3. Visit Settings → Permalinks → Save Changes (flushes rewrite rules so the
   `/results/` archive resolves).

## What this theme registers

| Item | Purpose |
|---|---|
| **CPT `case_study`** | Public posts at `/results/{slug}/` with archive at `/results/` |
| **Taxonomy `case_study_sector`** | Hierarchical categorization, archives at `/sector/{slug}/` |
| **CPT `team_member`** | Private CPT for team grid on About page |
| **ACF Field Group: Case Study Details** | Problem, Solution, Outcome, Primary Metric, Secondary Metrics (repeater), Engagement Period, Client Name |
| **ACF Field Group: Team Member Details** | Role, Short Bio, LinkedIn URL, Display Order |
| **Menu locations** | `primary`, `footer`, `legal` |
| **Theme supports** | `title-tag`, `post-thumbnails`, `custom-logo`, `html5`, `elementor` |

## Shortcodes

| Shortcode | Output |
|---|---|
| `[current_year]` | Current 4-digit year (footer copyright) |
| `[mecoy_reading_time]` | Estimated reading time on Insights posts |
| `[mecoy_sector_filter]` | Taxonomy filter bar for the Results Hub archive |
| `[mecoy_secondary_metrics]` | Renders ACF Repeater secondary metrics on Single Case Study (fallback if not using a Loop Item template) |

## File structure

```
mecoy-child/
├── style.css                ← WordPress theme header + design system tokens
├── functions.php            ← Slim manifest — requires inc/ files
├── README.md                ← This file
└── inc/
    ├── theme-supports.php   ← Theme supports + menu locations
    ├── enqueue.php          ← Stylesheet + font enqueueing
    ├── cpt-case-studies.php ← Case Study CPT + sector taxonomy
    ├── cpt-team.php         ← Team Member CPT
    ├── acf-fields.php       ← ACF field groups
    ├── shortcodes.php       ← All shortcodes listed above
    ├── tracking.php         ← UTM cookie capture for form attribution
    └── analytics.php        ← GA4 / GTM data layer pushes
```

## Design tokens

All design decisions live in CSS custom properties at the top of `style.css`:

```css
:root {
  --mecoy-navy: #1A2B3C;
  --mecoy-slate: #2F3E4E;
  --mecoy-off-white: #F7F5F1;
  --mecoy-hairline: #E5E2DC;
  --mecoy-muted: #6E7A85;
  --mecoy-font-display: "Playfair Display", Georgia, serif;
  --mecoy-font-body: "Inter", system-ui, sans-serif;
  --mecoy-container: 1240px;
}
```

Change a token, the entire site updates. Don't hardcode colors or fonts in
Elementor widgets — use Site Settings global colors / typography slots so
they pick up token changes automatically.

## CSS class hooks

Apply these via *Advanced → CSS Classes* on Elementor widgets / containers:

| Class | Where to apply |
|---|---|
| `mecoy-header` | Sticky header outer container |
| `mecoy-button` | Primary buttons (sitewide) |
| `mecoy-button--inverted` | Buttons on dark backgrounds (final CTA) |
| `mecoy-button--ghost` | Outline / secondary buttons (newsletter) |
| `mecoy-form` | Contact form widget |
| `mecoy-card` | Case Study Loop Item outer container |
| `mecoy-hero` | Homepage hero container |
| `mecoy-pillar` | Each Strategy Pillar container on homepage |
| `mecoy-logo-strip` | Logo Carousel / Gallery widget container |
| `mecoy-article-body` | Insights Single Post Content widget |
| `mecoy-footer` | Footer outer container |

## Working with the theme

### Adding new content types

Don't add CPT registration to `functions.php`. Create `inc/cpt-{name}.php`
and add a `require_once` to `functions.php`.

### Adding new ACF fields

Edit `inc/acf-fields.php`. Don't manage field groups via the WordPress admin —
they'll drift from the version-controlled source.

To export new fields from the admin (for prototyping):
1. ACF → Field Groups → tick the group → Bulk Actions → **Generate PHP**
2. Paste into `inc/acf-fields.php`, replacing the existing array.

### Adding new shortcodes

Add to `inc/shortcodes.php`. Keep them small and single-purpose.

### Customizing analytics

Edit `inc/analytics.php`. Each event is a discrete function — easy to add
new ones following the same pattern.

## Updating

This is a child theme — Hello Elementor parent updates safely without
overwriting any Mecoy customizations.

When updating Elementor major versions:
1. Test on staging first
2. Read the Elementor changelog for breaking changes
3. After update: Elementor → Tools → Regenerate CSS

## Credits

Built on [Hello Elementor](https://elementor.com/hello-theme/). Customizations
by Mecoy Communications.

## License

GPL v2 or later — same as WordPress.
