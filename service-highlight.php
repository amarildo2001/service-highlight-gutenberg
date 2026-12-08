<?php
/**
 * Plugin Name: Service Highlight
 * Description: A Gutenberg portfolio demo for an editable service callout.
 * Version: 1.0.0
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Text Domain: service-highlight
 */
defined( 'ABSPATH' ) || exit;

add_action( 'init', static function () {
	register_block_type( __DIR__ );
} );
