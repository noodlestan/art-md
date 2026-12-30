import type { Node } from 'mdast';
import { fromMarkdown } from 'mdast-util-from-markdown';

import type { NaturalBlock } from '../../../factories/index.js';
import { tagsToMdast } from '../../../serializer/tags/index.js';
import type { ConstructSerializer } from '../../types.js';

/**
 * Creates the `NaturalBlock` serializer, which parses the block's value with
 * `fromMarkdown` and merges paragraph children and tags into it.
 */
export function createNaturalBlockToMdast(): ConstructSerializer {
	return {
		name: 'NaturalBlock',
		toMdast(node, children) {
			const block = node as unknown as NaturalBlock;
			const parsed = fromMarkdown(block.value);
			if (block.type === 'paragraph' && children.length > 0) {
				const paragraph = parsed.children.find(child => child.type === 'paragraph');
				if (paragraph && 'children' in paragraph) {
					const tagNode = block.tags?.length ? tagsToMdast(block.tags) : null;
					paragraph.children = [
						...children,
						...(tagNode ? [tagNode] : []),
					] as typeof paragraph.children;
				}
			}
			return {
				type: 'root',
				children: parsed.children,
			} as Node;
		},
	};
}
