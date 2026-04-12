import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';

export default function save({ attributes }) {
    const { columns, rows, gap } = attributes;

    const blockProps = useBlockProps.save({
        className: 'md-grid',
        style: {
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, minmax(50px, auto))`,
            gap
        }
    });

    return (
        <div {...blockProps}>
            <InnerBlocks.Content />
        </div>
    );
}