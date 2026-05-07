<?php
/**
 * Style + font enqueueing.
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'wp_enqueue_scripts', function () {

	// Hello Elementor parent stylesheet.
	wp_enqueue_style(
		'hello-elementor-parent',
		get_template_directory_uri() . '/style.css',
		array(),
		wp_get_theme()->parent()->get( 'Version' )
	);

	// Mecoy child stylesheet.
	wp_enqueue_style(
		'mecoy-child',
		get_stylesheet_uri(),
		array( 'hello-elementor-parent' ),
		MECOY_VERSION
	);

	// Self-hosted fonts (place .woff2 files at /assets/fonts/ and uncomment).
	// wp_enqueue_style(
	// 	'mecoy-fonts',
	// 	MECOY_URI . '/assets/fonts/fonts.css',
	// 	array(),
	// 	MECOY_VERSION
	// );
}, 20 );

// Preconnect to Google Fonts if you're using the CDN-hosted route.
add_action( 'wp_head', function () {
	echo '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n";
	echo '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";
}, 1 );
