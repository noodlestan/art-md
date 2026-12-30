import type { Node } from 'mdast';

import { tagsToMdast } from '../../../private/tags/index.js';
import type { ConstructSerializer } from '../../types.js';
import type { FieldBlock } from '../index.js';

/**
 * Creates the `FieldBlock` serializer, which emits a strong label paragraph
 * with the field's tags appended.
 */
export function createFieldBlockToMdast(): ConstructSerializer {
	return {
		name: 'FieldBlock',
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		toMdast(node, _children) {
			const field = node as unknown as FieldBlock;
			const tagNode = field.tags?.length ? tagsToMdast(field.tags) : null;
			return {
				type: 'paragraph',
				children: [
					{
						type: 'strong',
						children: [{ type: 'text', value: `${field.name}:` }],
					},
					...(tagNode ? [tagNode] : []),
				],
			} as Node;
		},
	};
}
