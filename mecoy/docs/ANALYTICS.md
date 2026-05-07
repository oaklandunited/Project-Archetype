# Analytics — Event Specification

GA4 + Google Tag Manager schema for measuring how the site performs.
Implementation lives in `mecoy-child/inc/analytics.php` and the
GTM container.

## Setup

1. **GA4 property:** create at analytics.google.com → copy Measurement ID (`G-XXX`).
2. **GTM container:** create at tagmanager.google.com → install the GTM snippet
   sitewide via the **Insert Headers and Footers** plugin or a small `wp_head`
   filter.
3. **GA4 Configuration tag** in GTM → fires on All Pages → Measurement ID = your
   G-XXX.
4. Configure each event below as a GA4 Event tag triggered by a Custom Event
   matching the `event` parameter.

## Events

### `case_study_view`
Fires automatically on Single Case Study page load (server-rendered data
layer push from `inc/analytics.php`).

| Parameter | Type | Source |
|---|---|---|
| `case_study_slug` | string | Post slug |
| `case_study_sector` | string | Primary sector taxonomy term |
| `primary_metric` | string | ACF `cs_primary_metric` |

### `form_submit`
Fires after a successful Elementor form submission (server-side hook +
data layer push on the next page load).

| Parameter | Type | Source |
|---|---|---|
| `form_name` | string | Elementor form name |
| `form_location` | string | Hidden `source` field (header, hero, footer, etc.) |
| `form_goal` | string | Form select field |
| `form_urgency` | string | Form select field |
| `form_budget` | string | Form select field (optional) |
| `cs_ref` | string | Hidden `cs_ref` field — referencing case study slug |

### `cta_click`
Fires when any "Start the Conversation" button is clicked.

GTM trigger: Click — Just Links → match by CSS class `mecoy-button` or by
text `Start the Conversation`.

| Parameter | Type | Source |
|---|---|---|
| `cta_label` | string | Click Text |
| `cta_location` | string | Computed from page section (manual data attribute or page path) |
| `cta_destination` | string | Click URL |
| `page_path` | string | Page Path |

### `scroll_depth`
Fires at 25 / 50 / 75 / 100% on long pages.

GTM trigger: Built-in **Scroll Depth** trigger → Vertical Scroll Depths:
`25, 50, 75, 100` → Pages → matches RegEx `/results/.+|/insights/.+`.

| Parameter | Type | Source |
|---|---|---|
| `scroll_pct` | number | `{{Scroll Depth Threshold}}` |
| `page_template` | string | Manual data attribute on `<body>` |

### `outbound_click`
Fires on any link click to a domain other than `mecoy.com`.

GTM trigger: Click — Just Links → Click URL does not contain `mecoy.com`.

### `newsletter_signup`
Fires when the footer / inline newsletter form submits.

| Parameter | Type | Source |
|---|---|---|
| `signup_location` | string | `footer` / `insights_post` / `thank_you` |

### `case_study_engagement`
Soft-conversion signal — fires once per session when a user spends >30s on a
Single Case Study.

GTM trigger: Custom timer trigger (30000ms) → fires on Page Path matching
`/results/[^/]+/?$` → fires GA4 event `case_study_engagement` once per session.

## Mark as conversions in GA4

Admin → Events → toggle "Mark as conversion":
- `form_submit` (primary conversion)
- `newsletter_signup` (secondary conversion)
- `case_study_engagement` (engagement signal)

## Looker Studio dashboards

Build these in [Looker Studio](https://lookerstudio.google.com), connecting
your GA4 property:

### 1. Acquisition
- Sessions by source / medium (table)
- Organic vs. Direct vs. Referral vs. Social (donut)
- Top 10 landing pages (table with sessions, engagement rate, conversions)
- New vs. returning users (line chart over time)

### 2. Engagement
- Top 10 case studies by views + engagement time (table)
- Scroll depth distribution by page template (stacked bar)
- Average engagement time per page type (bar chart)
- Pages per session (scorecard)

### 3. Conversion funnel
Step-by-step retention chart:
1. Landing page view
2. Visited `/results/`
3. Visited a single case study
4. Visited `/contact`
5. Submitted contact form

### 4. Inquiry mix
- `form_goal` parameter distribution (donut chart)
- `form_urgency` × `form_budget` cross-tab (heatmap)
- Inquiries by `form_location` (bar chart)
- `cs_ref` attribution — which case studies drive inquiries (table)

## Privacy & consent

If the site is in scope for GDPR, CCPA, or similar:

- Install a consent management platform (CMP) like Cookiebot, Iubenda, or
  Complianz.
- Set GA4 + GTM tags to fire only after **statistics** consent is granted.
- Use Google Consent Mode v2 — pass `analytics_storage`, `ad_storage`,
  `ad_user_data`, `ad_personalization` based on user choice.
- Document data retention period in the privacy policy (GA4 default is
  14 months; can extend to 26 in property settings).

## Sanity checks (post-launch)

- Submit a test form → confirm `form_submit` event arrives in GA4 Realtime
  within 60s
- Visit a case study, scroll to bottom → confirm `scroll_depth` events fire
  at thresholds
- Click "Start the Conversation" from the header → confirm `cta_click` event
  fires with `cta_location: header`
- Add `?utm_source=test&utm_campaign=qa` to a URL → submit form → check that
  the GA4 event includes the UTM data (auto-attributed by GA4)

## Maintenance

- Audit events quarterly. Remove anything no longer used.
- Re-verify GA4 Realtime works after every Elementor or theme major update.
- Export the GTM container to `docs/gtm-export.json` whenever you make
  meaningful changes — version-control it.
