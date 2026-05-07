<?php
/**
 * ACF field groups — Case Study + Team Member.
 *
 * Requires Advanced Custom Fields (Pro recommended for Repeater).
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'acf/init', function () {

	if ( ! function_exists( 'acf_add_local_field_group' ) ) {
		return;
	}

	/* ----------------------------------------------------------
	 * Case Study Details
	 * ------------------------------------------------------- */
	acf_add_local_field_group( array(
		'key'    => 'group_mecoy_case_study',
		'title'  => 'Case Study Details',
		'fields' => array(
			array(
				'key'          => 'field_cs_client_name',
				'label'        => 'Client Name',
				'name'         => 'client_name',
				'type'         => 'text',
				'instructions' => 'Public-facing client name (or "Confidential" if NDA).',
			),
			array(
				'key'     => 'field_cs_problem',
				'label'   => 'The Problem',
				'name'    => 'cs_problem',
				'type'    => 'wysiwyg',
				'tabs'    => 'visual',
				'toolbar' => 'basic',
			),
			array(
				'key'     => 'field_cs_solution',
				'label'   => 'The Solution',
				'name'    => 'cs_solution',
				'type'    => 'wysiwyg',
				'tabs'    => 'visual',
				'toolbar' => 'basic',
			),
			array(
				'key'     => 'field_cs_outcome',
				'label'   => 'The Outcome',
				'name'    => 'cs_outcome',
				'type'    => 'wysiwyg',
				'tabs'    => 'visual',
				'toolbar' => 'basic',
			),
			array(
				'key'          => 'field_cs_primary_metric',
				'label'        => 'Primary Metric',
				'name'         => 'cs_primary_metric',
				'type'         => 'text',
				'instructions' => 'Headline number — e.g. "100M+ Impressions". Used on the Results Hub card.',
				'required'     => 1,
			),
			array(
				'key'          => 'field_cs_primary_metric_label',
				'label'        => 'Primary Metric Label',
				'name'         => 'cs_primary_metric_label',
				'type'         => 'text',
				'instructions' => 'Short caption beneath the headline metric — e.g. "Earned media reach".',
			),
			array(
				'key'        => 'field_cs_secondary_metrics',
				'label'      => 'Secondary Metrics',
				'name'       => 'cs_secondary_metrics',
				'type'       => 'repeater',
				'layout'     => 'table',
				'min'        => 0,
				'max'        => 4,
				'sub_fields' => array(
					array( 'key' => 'field_cs_sm_value', 'label' => 'Value', 'name' => 'metric_value', 'type' => 'text' ),
					array( 'key' => 'field_cs_sm_label', 'label' => 'Label', 'name' => 'metric_label', 'type' => 'text' ),
				),
			),
			array(
				'key'   => 'field_cs_engagement_period',
				'label' => 'Engagement Period',
				'name'  => 'cs_engagement_period',
				'type'  => 'text',
			),
		),
		'location' => array(
			array(
				array(
					'param'    => 'post_type',
					'operator' => '==',
					'value'    => 'case_study',
				),
			),
		),
		'position'        => 'normal',
		'label_placement' => 'top',
		'show_in_rest'    => 1,
	) );

	/* ----------------------------------------------------------
	 * Team Member Details
	 * ------------------------------------------------------- */
	acf_add_local_field_group( array(
		'key'    => 'group_mecoy_team',
		'title'  => 'Team Member Details',
		'fields' => array(
			array(
				'key'   => 'field_tm_role',
				'label' => 'Role',
				'name'  => 'role',
				'type'  => 'text',
			),
			array(
				'key'   => 'field_tm_short_bio',
				'label' => 'Short Bio',
				'name'  => 'short_bio',
				'type'  => 'textarea',
				'rows'  => 3,
			),
			array(
				'key'   => 'field_tm_linkedin',
				'label' => 'LinkedIn URL',
				'name'  => 'linkedin_url',
				'type'  => 'url',
			),
			array(
				'key'           => 'field_tm_order',
				'label'         => 'Display Order',
				'name'          => 'display_order',
				'type'          => 'number',
				'default_value' => 10,
				'instructions'  => 'Lower numbers appear first in the team grid.',
			),
		),
		'location' => array(
			array(
				array(
					'param'    => 'post_type',
					'operator' => '==',
					'value'    => 'team_member',
				),
			),
		),
		'position'        => 'normal',
		'label_placement' => 'top',
		'show_in_rest'    => 1,
	) );
} );
