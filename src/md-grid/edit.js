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
        className: 'ma-grid-editor',
        style: {
            '--cols': columns,
            '--rows': rows,
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            gap
        }
    });

    return (
        <>
            {/* Inspector sidebar controls */}
            <InspectorControls>
                <PanelBody title={__('Grid Settings', 'ma-grid')} initialOpen={true}>

                    <RangeControl
                        label={__('Columns', 'ma-grid')}
                        value={columns}
                        onChange={(val) => setAttributes({ columns: val })}
                        min={1}
                        max={24}
                    />

                    <RangeControl
                        label={__('Rows', 'ma-grid')}
                        value={rows}
                        onChange={(val) => setAttributes({ rows: val })}
                        min={1}
                        max={24}
                    />

                    <TextControl
                        label={__('Gap', 'ma-grid')}
                        value={gap}
                        onChange={(val) => setAttributes({ gap: val })}
                        help={__('Use CSS units (e.g. 10px, 1rem, 2%)', 'ma-grid')}
                    />

                </PanelBody>
            </InspectorControls>

            {/* Grid container */}
            <div {...blockProps}>
                <InnerBlocks
                    allowedBlocks={['create-block/md-grid-item']}
                    orientation="horizontal"
                    renderAppender={() => (
                        <InnerBlocks.ButtonBlockAppender />
                    )}
                />
            </div>
        </>
    );
}