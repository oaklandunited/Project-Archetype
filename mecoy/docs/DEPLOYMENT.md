# Deployment & Migration Guide

End-to-end checklist for setting up Mecoy from a fresh WordPress install
through production launch.

## Prerequisites

- WordPress 6.0+
- PHP 7.4+ (8.1+ recommended)
- WP-CLI installed
- Domain DNS pointed at the host
- SSL certificate provisioned
- License keys for **Elementor Pro** and **Advanced Custom Fields Pro**

## A · Environment bootstrap

```bash
# 1. WordPress core
wp core download --version=latest
wp config create --dbname=mecoy_local --dbuser=root --dbpass=root --dbhost=127.0.0.1
wp core install \
  --url="https://mecoy.local" \
  --title="Mecoy Communications" \
  --admin_user="mecoy_admin" \
  --admin_password="$(openssl rand -base64 24)" \
  --admin_email="dev@mecoy.com" \
  --skip-email

# 2. Themes
wp theme install hello-elementor --activate
# Upload mecoy-child to wp-content/themes/, then:
wp theme activate mecoy-child

# 3. Plugins
wp plugin install elementor advanced-custom-fields wordpress-seo wp-mail-smtp \
  safe-svg redirection --activate
# Pro plugins (uploaded ZIPs)
wp plugin install elementor-pro.zip --activate
wp plugin install advanced-custom-fields-pro.zip --activate

# 4. Permalinks
wp rewrite structure '/%postname%/' --hard

# 5. Drop default content
wp post delete 1 2 3 --force
wp comment delete 1 --force

# 6. Site settings
wp option update blogdescription "Strategic communications for the people who matter."
wp option update default_comment_status closed
wp option update default_ping_status closed
wp option update timezone_string "America/New_York"
wp option update start_of_week 1
```

## B · Elementor configuration

```bash
wp option update elementor_disable_color_schemes yes
wp option update elementor_disable_typography_schemes yes
wp option update elementor_css_print_method external
wp option update elementor_experiment-e_optimized_assets_loading active
wp option update elementor_experiment-e_optimized_css_loading active
wp option update elementor_experiment-container active
wp option update elementor_experiment-nested-elements active
wp elementor flush-css
```

Then in the admin:
1. **Elementor → Tools → Import / Export Kit** → upload `kit/mecoy-kit.json`
2. Tick **Site Settings** → Import.

## C · Sandbox content (optional but recommended for staging)

```bash
wp plugin install wordpress-importer --activate
wp import sandbox/mecoy-sandbox.xml --authors=create
```

Set the homepage:
```bash
wp option update show_on_front page
HOME_ID=$(wp post list --post_type=page --name=home --field=ID)
wp option update page_on_front $HOME_ID
```

## D · Theme Builder templates

Build these in **Elementor → Templates → Theme Builder** following the layout
specs in the project README. At minimum:

- [ ] Mecoy Header (Header — Entire Site)
- [ ] Mecoy Footer (Footer — Entire Site)
- [ ] Mecoy Single Case Study (Single → Case Studies)
- [ ] Mecoy Results Hub (Archive → Case Studies)
- [ ] Mecoy Case Study Card (Loop Item)
- [ ] Mecoy Single Insight (Single → Posts)
- [ ] Mecoy Insights Archive (Archive → Posts)

Once built, export them to `templates/` and commit so they can be re-imported
on other environments.

## E · Brand assets

1. Upload logo files from `brand/` to **Media Library**:
   - `logo-navy.svg` (set as Custom Logo: Customizer → Site Identity)
   - `logo-offwhite.svg` (use in footer template)
2. Generate favicon set from `brand/favicon.svg` via
   [realfavicongenerator.net](https://realfavicongenerator.net) → upload PNGs
   to `wp-content/themes/mecoy-child/assets/images/`.
3. Set Site Icon: Customizer → Site Identity → Site Icon → upload 512×512 PNG.
4. Upload `brand/og-default.png` (after exporting from SVG) to Yoast → Social
   → Facebook → Default Image.

## F · Performance

```bash
# Image optimization
wp plugin install ewww-image-optimizer --activate
wp ewwwio optimize-all

# Tighten WP defaults
wp config set WP_POST_REVISIONS 5
wp config set WP_MEMORY_LIMIT 256M
wp config set WP_MAX_MEMORY_LIMIT 512M
```

Install a caching plugin (LiteSpeed Cache or WP Rocket) and configure:
- Minify HTML / CSS / JS
- Lazy-load images below the fold (excluding hero featured images)
- Defer non-critical CSS
- DNS prefetch for `fonts.gstatic.com`

If using Cloudflare:
- Auto Minify: HTML / CSS / JS = ON
- Brotli compression: ON
- HTTP/3: ON
- Rocket Loader: **OFF** (breaks Elementor animations)
- Page Rules: cache everything on `/`, `/results/`, `/insights/`; bypass
  `/wp-admin/*` and `/wp-login.php`.

## G · Security hardening

```bash
# Disable file editing in admin
wp config set DISALLOW_FILE_EDIT true

# Disable XML-RPC if not needed
wp option update enable_xmlrpc 0

# Hide WP version
# (already handled by inc/theme-supports.php removing wp_generator)

# Force SSL admin
wp config set FORCE_SSL_ADMIN true
```

Install **Wordfence** or **Solid Security**:
- Enable firewall in Production mode
- Enable 2FA for all admin users
- Schedule weekly malware scans

## H · Staging → Production migration

```bash
# On staging
wp db export staging-backup-$(date +%Y%m%d).sql
rsync -avz wp-content/uploads/ prod:/path/to/wp-content/uploads/
scp staging-backup-*.sql prod:/path/

# On production
wp db import staging-backup-*.sql
wp search-replace "https://staging.mecoy.com" "https://mecoy.com" \
  --all-tables --skip-columns=guid --report-changed-only
wp search-replace "//staging.mecoy.com" "//mecoy.com" \
  --all-tables --skip-columns=guid

# Flush all caches
wp cache flush
wp elementor flush-css
wp rewrite flush --hard
```

## I · Pre-launch QA

| # | Check | How |
|---|---|---|
| 1 | All Theme Builder templates render without console errors | DevTools console on each |
| 2 | Mobile breakpoints clean at 375 / 768 / 1024 / 1440 | DevTools device toolbar |
| 3 | Lighthouse: Performance ≥85 / A11y ≥95 / SEO ≥95 | `npx lighthouse https://mecoy.com --view` |
| 4 | Core Web Vitals: LCP <2.5s · CLS <0.1 · INP <200ms | PageSpeed Insights |
| 5 | Form submission delivers email + saves to DB | Elementor → Submissions |
| 6 | Auto-acknowledge fires from `hello@mecoy.com` | Test inbox + SMTP logs |
| 7 | reCAPTCHA fires on suspicious submissions | VPN test |
| 8 | UTM cookies populate hidden form fields | Visit `/?utm_source=test`, submit, check record |
| 9 | Case Study archive paginates at 9+ items | Create test posts, verify page 2 |
| 10 | Sector taxonomy archives use Results Hub template | Visit `/sector/technology/` |
| 11 | Featured Image dynamic tag works on Single | Set + unset featured images |
| 12 | ACF dynamic tags render with empty-state hiding | Publish a case study with optional fields blank |
| 13 | Sticky header transitions smoothly on real device | Test on phone |
| 14 | 404 page exists and is on-brand | Visit `/this-does-not-exist` |
| 15 | RSS at `/feed/` works | `curl -I https://mecoy.com/feed/` |
| 16 | Sitemap at `/sitemap_index.xml` lists all CPTs | Submit to Search Console |
| 17 | `robots.txt` permits crawl, blocks `/wp-admin/` | `curl https://mecoy.com/robots.txt` |
| 18 | SSL: A+ on SSL Labs | https://www.ssllabs.com/ssltest/ |
| 19 | Cookie banner before tracking scripts (if GDPR scope) | DevTools Network tab |
| 20 | GA4 events fire for form submission, scroll, outbound | GA4 Realtime |
| 21 | Search Console verified, sitemap submitted | Google Search Console |
| 22 | Backup automation running daily | Hosting / plugin schedule |
| 23 | Wordfence in Production mode | Plugin dashboard |
| 24 | 2FA enabled for all admin users | Plugins → Wordfence Login Security |
| 25 | Staging locked: HTTP basic auth + `noindex` | Hosting + Yoast |

## J · Post-launch (week 1)

- **Uptime:** UptimeRobot or Better Stack — 5-min checks from 3 regions
- **Form delivery:** internal team subscribed to inquiries inbox; verify each
  submission lands within 60 seconds
- **Real User Monitoring:** Cloudflare Web Analytics or Plausible
- **Search Console:** check Coverage + Core Web Vitals daily for 7 days
- **Error logs:** check hosting error log daily; resolve any PHP warnings
