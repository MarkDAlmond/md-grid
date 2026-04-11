import { __ } from '@wordpress/i18n';
import {
    useBlockProps,
    InnerBlocks,
    InspectorControls
} from '@wordpress/block-editor';

import {
    PanelBody,
    RangeControl,
    TextControl
} from '@wordpress/components';

import './editor.scss';

export default function Edit({ attributes, setAttributes }) {
    const { columns, rows, gap } = attributes;


	const blockProps = useBlockProps({
		className: 'md-grid-editor',
	});

    const layoutStyle = {
  
    '--gap': gap
    };
    return (
        <>
            {/* Sidebar controls */}
            <InspectorControls>
                <PanelBody title={__('Grid Settings', 'md-grid')}>

                    <RangeControl
                        label={__('Columns', 'md-grid')}
                        value={columns}
                        onChange={(val) => setAttributes({ columns: val })}
                        min={1}
                        max={24}
                    />

                    <RangeControl
                        label={__('Rows', 'md-grid')}
                        value={rows}
                        onChange={(val) => setAttributes({ rows: val })}
                        min={1}
                        max={24}
                    />

                    <TextControl
                        label={__('Gap', 'md-grid')}
                        value={gap}
                        onChange={(val) => setAttributes({ gap: val })}
                        help={__('e.g. 10px, 1rem')}
                    />

                </PanelBody>
            </InspectorControls>

            {/* GRID */}
            <div {...blockProps}>
                 <div style={layoutStyle}>
                    <InnerBlocks
                        allowedBlocks={['create-block/md-grid-item']}
                        renderAppender={InnerBlocks.ButtonBlockAppender}
                    />
                </div>
            </div>
        </>
    );
}