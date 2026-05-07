# Mecoy Site — Internal Handoff

A one-page summary of the system for the team that will maintain this site
day-to-day. Pin this somewhere accessible.

## What this site is

A custom-themed WordPress site built on **Hello Elementor** + **Elementor Pro**
+ **Advanced Custom Fields**. The brand voice is editorial and minimalist;
the design system is **token-driven** — colors, typography, spacing all live in
one place (Elementor Site Settings + the child theme `style.css`) so changes
ripple consistently across the site.

## How to update common things

| I want to… | Do this |
|---|---|
| **Add a new case study** | Case Studies → Add New. Fill in the title, body, sector, featured image, and the ACF fields (Problem / Solution / Outcome / Primary Metric). Publish. It auto-appears on `/results/` and shows on the homepage if marked as Featured. |
| **Update the homepage hero copy** | Pages → Home → Edit with Elementor → click the hero heading → edit. Save. |
| **Change a brand color sitewide** | Elementor → Site Settings → Global Colors → click the color → pick new hex → Save & Update. Every widget using that color slot updates automatically. |
| **Change body or heading typography** | Elementor → Site Settings → Typography → adjust → Save & Update. |
| **Add a new page** | Pages → Add New → set Page Template to "Elementor Canvas" → Edit with Elementor. Save and add to the Primary menu (Appearance → Menus). |
| **Add a team member** | Team → Add New. Fill name, role, bio, headshot, display order. The About page team grid auto-updates. |
| **Write an Insights post** | Posts → Add New. Standard Gutenberg or Classic Editor. Set a category. Featured image renders 16:10 on the archive. |
| **Update the sticky header** | Templates → Theme Builder → "Mecoy Header" → Edit. Logo, nav, CTA all live here. |
| **Update the footer** | Templates → Theme Builder → "Mecoy Footer" → Edit. |
| **Change the contact form fields** | Pages → Contact → Edit with Elementor → click the Form widget → Form Fields tab. Email recipients are in Actions After Submit → Email. |

## What lives where

```
WordPress Admin
├── Pages              ← Home, Approach, About, Contact, Privacy, Terms
├── Posts              ← Insights articles
├── Case Studies       ← Sector taxonomy + ACF fields (Problem/Solution/Outcome/Metric)
├── Team               ← Senior practitioners shown on About
├── Media              ← Images, PDFs
├── Appearance
│   └── Menus          ← Primary, Footer, Legal
├── Elementor
│   ├── Site Settings  ← Brand colors, typography, layout, buttons
│   └── Theme Builder  ← Header, Footer, Single, Archive, Loop Items
└── Tools → Import     ← Use mecoy-sandbox.xml to seed demo content
```

## Brand essentials

| Element | Value |
|---|---|
| Display font | Playfair Display (600 / 500) |
| Body font | Inter (400 / 500) |
| Deep Navy (primary) | `#1A2B3C` |
| Slate (secondary) | `#2F3E4E` |
| Off-White (background) | `#F7F5F1` |
| Hairline (borders) | `#E5E2DC` |
| Muted (captions) | `#6E7A85` |
| Container width | 1240px |
| Body line-height | 1.7 |

## Editorial voice

- **Plain words.** If a sentence sounds like agency-speak, rewrite it.
- **Short.** Hero copy under 18 words. Card titles under 12.
- **Specific.** Numbers, names, outcomes. "$400M revenue protected" beats
  "significant impact."
- **Confident, not cute.** No exclamation points. No emoji. No filler ("we're
  thrilled to announce…").
- **Editorial spacing.** White space is part of the design. If something feels
  cramped, add more space before adding more words.

## Don't / Avoid

- Don't add carousels or hero videos to the homepage. Restraint is the brand.
- Don't bypass Site Settings to set per-widget colors or fonts — it breaks
  global consistency.
- Don't paste copy from external docs as Word-formatted text. Strip formatting
  first (paste as plain text → re-apply heading levels in the editor).
- Don't add stock photos. Use Featured Images only for case studies that have
  real client artwork or commissioned photography.
- Don't change the global font sizes for individual headings. If something
  needs to be bigger, it probably needs to be a different heading level.

## Plugin essentials

| Plugin | Why it matters |
|---|---|
| **Elementor + Elementor Pro** | The page builder. Updates monthly — read changelogs before applying major versions. |
| **Advanced Custom Fields Pro** | Powers the Case Study and Team fields. Don't change field schemas in the admin; edit `inc/acf-fields.php` instead. |
| **Yoast SEO** | Sitemaps, meta titles/descriptions, OG image overrides. |
| **WP Mail SMTP** | Reliable email delivery for form submissions. Check delivery logs weekly. |
| **Wordfence / Solid Security** | Firewall + malware scan. |
| **Caching** (LiteSpeed / WP Rocket) | Performance. Purge cache after global setting changes. |

## When something breaks

1. **Forms not delivering** → check WP Mail SMTP → Email Log. If broken, check
   the SMTP credentials.
2. **Layout looks wrong after an update** → purge cache + Elementor
   regenerate CSS (Elementor → Tools → Regenerate CSS).
3. **Dynamic tags showing field keys instead of values** → Elementor Pro license
   or ACF Pro plugin is likely deactivated. Check Plugins page.
4. **Custom fields missing** → make sure `mecoy-child` theme is active.
   Deactivating the theme also deactivates the field group registrations.
5. **404 on case study URLs** → Settings → Permalinks → Save (this flushes
   rewrite rules).

## Who to call

| Issue | Owner |
|---|---|
| Content / copy | Editorial team |
| Brand / design | Brand lead |
| Plugin updates / WP version | Web ops |
| Hosting / DNS / SSL | Hosting provider |
| Major redesigns | External design partner |

## Backups

Daily automated backups via the hosting panel (or UpdraftPlus / BlogVault).
Verify weekly that backups are running and **restorable** — schedule a
quarterly restore test against a staging environment.
