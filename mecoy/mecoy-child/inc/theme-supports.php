<?php
/**
 * Theme supports + menu locations.
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array(
		'height'      => 80,
		'width'       => 240,
		'flex-height' => true,
		'flex-width'  => true,
	) );
	add_theme_support( 'html5', array(
		'search-form',
		'comment-form',
		'comment-list',
		'gallery',
		'caption',
		'script',
		'style',
	) );
	add_theme_support( 'elementor' );
	add_theme_support( 'editor-styles' );

	register_nav_menus( array(
		'primary' => __( 'Primary Menu', 'mecoy' ),
		'footer'  => __( 'Footer Menu', 'mecoy' ),
		'legal'   => __( 'Legal Menu', 'mecoy' ),
	) );
} );

// Trim default WordPress chrome we don't need.
add_action( 'init', function () {
	remove_action( 'wp_head', 'wp_generator' );
	remove_action( 'wp_head', 'wlwmanifest_link' );
	remove_action( 'wp_head', 'rsd_link' );
	remove_action( 'wp_head', 'wp_shortlink_wp_head' );
} );

// Editorial excerpt ellipsis.
add_filter( 'excerpt_more', function () {
	return '…';
} );

// Sensible excerpt length.
add_filter( 'excerpt_length', function () {
	return 28;
}, 999 );

// Flush rewrites once on theme switch (CPT/taxonomy registration covers itself, but be safe).
add_action( 'after_switch_theme', function () {
	flush_rewrite_rules();
} );
