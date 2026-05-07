<?php
/**
 * Lead-source tracking — capture UTM parameters as cookies that the contact
 * form auto-fills via hidden fields.
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', function () {

	if ( is_admin() ) {
		return;
	}

	$utm_keys = array( 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content' );
	$has_utm  = false;

	foreach ( $utm_keys as $key ) {
		if ( isset( $_GET[ $key ] ) ) {
			$has_utm = true;
			break;
		}
	}

	if ( ! $has_utm ) {
		return;
	}

	foreach ( $utm_keys as $key ) {
		if ( isset( $_GET[ $key ] ) ) {
			setcookie(
				'mecoy_' . $key,
				sanitize_text_field( wp_unslash( $_GET[ $key ] ) ),
				time() + 30 * DAY_IN_SECONDS,
				COOKIEPATH,
				COOKIE_DOMAIN,
				is_ssl(),
				true
			);
		}
	}
} );
