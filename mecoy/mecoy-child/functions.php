<?php
/**
 * Mecoy Communications — Theme Functions
 *
 * Slim manifest. All concerns are split into named files under /inc.
 *
 * @package Mecoy
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MECOY_VERSION', '1.0.0' );
define( 'MECOY_PATH', get_stylesheet_directory() );
define( 'MECOY_URI', get_stylesheet_directory_uri() );

require_once MECOY_PATH . '/inc/theme-supports.php';
require_once MECOY_PATH . '/inc/enqueue.php';
require_once MECOY_PATH . '/inc/cpt-case-studies.php';
require_once MECOY_PATH . '/inc/cpt-team.php';
require_once MECOY_PATH . '/inc/acf-fields.php';
require_once MECOY_PATH . '/inc/shortcodes.php';
require_once MECOY_PATH . '/inc/tracking.php';
require_once MECOY_PATH . '/inc/analytics.php';
