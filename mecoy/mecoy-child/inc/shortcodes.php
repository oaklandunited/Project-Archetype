<?php
/**
 * Shortcodes — small reusable bits of dynamic content.
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * [current_year] — for footer copyright.
 */
add_shortcode( 'current_year', function () {
	return esc_html( gmdate( 'Y' ) );
} );

/**
 * [mecoy_reading_time] — estimated reading time on Insights posts.
 */
add_shortcode( 'mecoy_reading_time', function () {
	$post = get_post();
	if ( ! $post ) {
		return '';
	}
	$words   = str_word_count( wp_strip_all_tags( $post->post_content ) );
	$minutes = max( 1, (int) ceil( $words / 220 ) );
	return sprintf(
		/* translators: %d: minutes. */
		esc_html__( '%d min read', 'mecoy' ),
		$minutes
	);
} );

/**
 * [mecoy_sector_filter] — taxonomy filter bar for the Results Hub archive.
 */
add_shortcode( 'mecoy_sector_filter', function () {
	$terms = get_terms( array(
		'taxonomy'   => 'case_study_sector',
		'hide_empty' => true,
	) );
	if ( is_wp_error( $terms ) || empty( $terms ) ) {
		return '';
	}
	$current = is_tax( 'case_study_sector' ) ? get_queried_object_id() : 0;
	ob_start();
	echo '<nav class="mecoy-filter" aria-label="' . esc_attr__( 'Filter by sector', 'mecoy' ) . '">';
	printf(
		'<a class="mecoy-filter__item%s" href="%s">%s</a>',
		$current ? '' : ' is-active',
		esc_url( get_post_type_archive_link( 'case_study' ) ),
		esc_html__( 'All', 'mecoy' )
	);
	foreach ( $terms as $term ) {
		printf(
			'<a class="mecoy-filter__item%s" href="%s">%s</a>',
			$current === $term->term_id ? ' is-active' : '',
			esc_url( get_term_link( $term ) ),
			esc_html( $term->name )
		);
	}
	echo '</nav>';
	return ob_get_clean();
} );

/**
 * [mecoy_secondary_metrics] — fallback for ACF Repeater on Single Case Study.
 * Use this if you don't want to build a Loop Item template for the repeater.
 */
add_shortcode( 'mecoy_secondary_metrics', function () {
	if ( ! function_exists( 'have_rows' ) || ! have_rows( 'cs_secondary_metrics' ) ) {
		return '';
	}
	ob_start();
	echo '<div class="mecoy-metric-grid">';
	while ( have_rows( 'cs_secondary_metrics' ) ) {
		the_row();
		printf(
			'<div class="mecoy-metric"><span class="mecoy-metric__value">%s</span><span class="mecoy-metric__label">%s</span></div>',
			esc_html( get_sub_field( 'metric_value' ) ),
			esc_html( get_sub_field( 'metric_label' ) )
		);
	}
	echo '</div>';
	return ob_get_clean();
} );
