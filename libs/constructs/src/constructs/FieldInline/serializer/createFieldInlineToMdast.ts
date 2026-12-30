import type { Node } from 'mdast';

import type { FieldInline } from '../../../factories/index.js';
import { tagsToMdast } from '../../../serializer/tags/index.js';
import type { ConstructSerializer } from '../../types.js';

/**
 * Creates the `FieldInline` serializer, which emits a strong label paragraph
 * that holds the field's children and tags.
 */
export function createFieldInlineToMdast(): ConstructSerializer {
	return {
		name: 'FieldInline',
		toMdast(node, children) {
			const field = node as unknown as FieldInline;
			const tagNode = field.tags?.length ? tagsToMdast(field.tags) : null;
			return {
				type: 'paragraph',
				children: [
					{
						type: 'strong',
						children: [{ type: 'text', value: `${field.name}:` }],
					},
					{ type: 'text', value: ' ' },
					...children,
					...(tagNode ? [tagNode] : []),
				],
			} as Node;
		},
	};
}
