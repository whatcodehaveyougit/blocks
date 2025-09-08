/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @return {Element} Element to render.
 */
import { useBlockProps } from '@wordpress/block-editor';
import { HeaderContent } from './HeaderContent';

export default function save() {
	const blockProps = useBlockProps.save({
		className: 'custom-header-block',
	});

	// Debug: Add a console log
	console.log('Header block save function called');

	return (
		<header {...blockProps}>
			<HeaderContent />
		</header>
	);
}
