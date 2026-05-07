<?php
/**
 * GA4 / GTM data layer pushes.
 *
 * @package Mecoy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Push case_study_view event on Single Case Study render.
 */
add_action( 'wp_head', function () {

	if ( ! is_singular( 'case_study' ) ) {
		return;
	}

	$post_id = get_queried_object_id();
	$slug    = get_post_field( 'post_name', $post_id );
	$sectors = wp_get_post_terms( $post_id, 'case_study_sector', array( 'fields' => 'names' ) );
	$metric  = function_exists( 'get_field' ) ? get_field( 'cs_primary_metric', $post_id ) : '';

	$payload = array(
		'event'             => 'case_study_view',
		'case_study_slug'   => $slug,
		'case_study_sector' => is_array( $sectors ) && ! empty( $sectors ) ? $sectors[0] : '',
		'primary_metric'    => $metric ? $metric : '',
	);
	?>
	<script>
		window.dataLayer = window.dataLayer || [];
		window.dataLayer.push(<?php echo wp_json_encode( $payload ); ?>);
	</script>
	<?php
}, 5 );

/**
 * Hook Elementor form submissions and push form_submit event.
 *
 * Requires Elementor Pro. The action runs server-side after a successful submit;
 * we render an inline script on the next page load via a transient flag.
 */
add_action( 'elementor_pro/forms/new_record', function ( $record, $handler ) {

	$form_name = $record->get_form_settings( 'form_name' );
	$fields    = $record->get( 'fields' );

	$goal    = isset( $fields['goal']['value'] )       ? $fields['goal']['value']       : '';
	$urgency = isset( $fields['urgency']['value'] )    ? $fields['urgency']['value']    : '';
	$budget  = isset( $fields['budget']['value'] )     ? $fields['budget']['value']     : '';
	$source  = isset( $fields['source']['value'] )     ? $fields['source']['value']     : '';
	$cs_ref  = isset( $fields['cs_ref']['value'] )     ? $fields['cs_ref']['value']     : '';

	set_transient(
		'mecoy_form_submit_' . session_id(),
		array(
			'form_name'     => $form_name,
			'form_location' => $source,
			'form_goal'     => $goal,
			'form_urgency'  => $urgency,
			'form_budget'   => $budget,
			'cs_ref'        => $cs_ref,
		),
		60
	);
}, 10, 2 );

/**
 * Print form_submit event on the page after redirect (e.g. /thank-you/).
 */
add_action( 'wp_footer', function () {

	$key  = 'mecoy_form_submit_' . session_id();
	$data = get_transient( $key );

	if ( ! $data ) {
		return;
	}

	delete_transient( $key );
	$data['event'] = 'form_submit';
	?>
	<script>
		window.dataLayer = window.dataLayer || [];
		window.dataLayer.push(<?php echo wp_json_encode( $data ); ?>);
	</script>
	<?php
}, 99 );
