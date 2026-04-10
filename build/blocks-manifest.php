<?php
// This file is generated. Do not modify it manually.
return array(
	'md-grid' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/md-grid',
		'version' => '0.1.0',
		'title' => 'Md Grid',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Grid block',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'md-grid',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'usesContext' => array(
			'ma-grid/columns',
			'ma-grid/rows'
		),
		'attributes' => array(
			'colStart' => array(
				'type' => 'number',
				'default' => 1
			),
			'colSpan' => array(
				'type' => 'number',
				'default' => 2
			),
			'rowStart' => array(
				'type' => 'number',
				'default' => 1
			),
			'rowSpan' => array(
				'type' => 'number',
				'default' => 1
			)
		)
	)
);
