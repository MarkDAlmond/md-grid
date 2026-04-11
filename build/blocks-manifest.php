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
			'md-grid/columns',
			'md-grid/rows'
		),
		'attributes' => array(
			'columns' => array(
				'type' => 'number',
				'default' => 3
			),
			'rows' => array(
				'type' => 'number',
				'default' => 3
			),
			'gap' => array(
				'type' => 'string',
				'default' => '10px'
			),
			'gridBackground' => array(
				'type' => 'string',
				'default' => '#111111'
			),
			'itemBackground' => array(
				'type' => 'string',
				'default' => '#222222'
			),
			'itemTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			)
		)
	)
);
