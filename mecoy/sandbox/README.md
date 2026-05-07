# Mecoy Sandbox Content

`mecoy-sandbox.xml` is a WordPress eXtended RSS (WXR) export containing
placeholder content for spinning up a demo Mecoy site in seconds.

## What's inside

- **8 cornerstone pages:** Home, Approach, About, Contact, Privacy, Terms,
  Thank You, Subscribed (all assigned the Elementor Canvas page template).
- **4 sample case studies** across Technology, Financial Services, Healthcare,
  and Public Affairs, each with full ACF data populated (problem, solution,
  outcome, primary metric, engagement period).
- **2 Insights posts** demonstrating the editorial voice.
- **4 sector taxonomy terms** for the Results Hub filter.
- **1 sample team member** to seed the About page team grid.
- **1 author** (`mecoy_admin`).

## Import sequence

1. Make sure the `mecoy-child` theme is **active** before importing — the WXR
   relies on the `case_study` and `team_member` post types being registered.
2. WordPress admin → **Tools → Import → WordPress** → install the WP Importer
   plugin if prompted.
3. Upload `mecoy-sandbox.xml` → on the next screen, assign the imported author
   to an existing user (or create a new one). Check "Download and import file
   attachments" if you have featured images linked externally (this WXR has
   none — see below).
4. Submit. Visit `/results/` to confirm the case studies render and that the
   ACF dynamic tags populate on the Single template.

## Featured images

WXR doesn't transfer image binaries. Set Featured Images manually after import,
or sideload from a placeholder service (Unsplash, Lorem Picsum) using a small
script:

```php
add_action( 'admin_init', function () {
	if ( ! current_user_can( 'manage_options' ) || ! isset( $_GET['mecoy_seed_images'] ) ) return;

	$placeholders = array(
		200 => 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600',
		201 => 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600',
		202 => 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=1600',
		203 => 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1600',
	);

	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';

	foreach ( $placeholders as $post_id => $url ) {
		if ( get_post_thumbnail_id( $post_id ) ) continue;
		$attachment_id = media_sideload_image( $url, $post_id, null, 'id' );
		if ( ! is_wp_error( $attachment_id ) ) {
			set_post_thumbnail( $post_id, $attachment_id );
		}
	}
	wp_die( 'Sandbox images seeded.' );
} );
```

Trigger by visiting `/wp-admin/?mecoy_seed_images=1`. Remove this snippet
before launch.

## Post-import cleanup

- Set Home as the static front page: **Settings → Reading → Front page**
  → "A static page" → Home.
- Set Insights as the posts page if you want a dedicated blog landing.
- Replace placeholder client names ("Confidential — Fortune 500 SaaS") with
  real client names when permission is granted.
- Delete the sample team member or replace with real partners.
