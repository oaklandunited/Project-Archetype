<?php
/**
 * Custom Post Type: team_member (private — not publicly browsable, used in Loop Grid only).
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', function () {
	register_post_type( 'team_member', array(
		'label'        => __( 'Team', 'mecoy' ),
		'labels'       => array(
			'singular_name' => __( 'Team Member', 'mecoy' ),
			'add_new_item'  => __( 'Add Team Member', 'mecoy' ),
			'edit_item'     => __( 'Edit Team Member', 'mecoy' ),
		),
		'public'       => false,
		'show_ui'      => true,
		'show_in_rest' => true,
		'supports'     => array( 'title', 'editor', 'thumbnail' ),
		'menu_icon'    => 'dashicons-groups',
		'has_archive'  => false,
		'rewrite'      => false,
	) );
} );
