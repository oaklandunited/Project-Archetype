<?php
/**
 * Custom Post Type: case_study + taxonomy: case_study_sector
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', function () {

	$labels = array(
		'name'           => __( 'Case Studies', 'mecoy' ),
		'singular_name'  => __( 'Case Study', 'mecoy' ),
		'menu_name'      => __( 'Case Studies', 'mecoy' ),
		'name_admin_bar' => __( 'Case Study', 'mecoy' ),
		'archives'       => __( 'Results Hub', 'mecoy' ),
		'all_items'      => __( 'All Case Studies', 'mecoy' ),
		'add_new_item'   => __( 'Add New Case Study', 'mecoy' ),
		'add_new'        => __( 'Add New', 'mecoy' ),
		'edit_item'      => __( 'Edit Case Study', 'mecoy' ),
		'view_item'      => __( 'View Case Study', 'mecoy' ),
		'search_items'   => __( 'Search Case Studies', 'mecoy' ),
	);

	register_post_type( 'case_study', array(
		'label'           => __( 'Case Study', 'mecoy' ),
		'description'     => __( 'Mecoy client outcomes and case studies', 'mecoy' ),
		'labels'          => $labels,
		'supports'        => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields', 'elementor' ),
		'public'          => true,
		'show_ui'         => true,
		'show_in_menu'    => true,
		'show_in_rest'    => true,
		'menu_position'   => 5,
		'menu_icon'       => 'dashicons-awards',
		'has_archive'     => 'results',
		'rewrite'         => array( 'slug' => 'results', 'with_front' => false ),
		'capability_type' => 'post',
		'hierarchical'    => false,
	) );

	register_taxonomy( 'case_study_sector', 'case_study', array(
		'label'             => __( 'Sector', 'mecoy' ),
		'public'            => true,
		'hierarchical'      => true,
		'show_admin_column' => true,
		'show_in_rest'      => true,
		'rewrite'           => array( 'slug' => 'sector' ),
	) );
} );
