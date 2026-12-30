import type { Node } from 'mdast';

import { tagsToMdast } from '../../../private/tags/index.js';
import type { ConstructSerializer } from '../../types.js';
import type { FieldInline } from '../index.js';

/** Mdast node types that cannot live inside a paragraph's phrasing content. */
const BLOCK_NODE_TYPES = new Set([
	'list',
	'listItem',
	'paragraph',
	'heading',
	'blockquote',
	'code',
	'thematicBreak',
	'table',
]);

/**
 * Creates the `FieldInline` serializer, which emits a strong label paragraph
 * that holds the field's inline children and tags. Block-level children
 * (such as a list) cannot live inside the paragraph, so they are hoisted out
 * and returned as siblings under a root node.
 */
export function createFieldInlineToMdast(): ConstructSerializer {
	return {
		name: 'FieldInline',
		toMdast(node, children) {
			const field = node as unknown as FieldInline;
			const tagNode = field.tags?.length ? tagsToMdast(field.tags) : null;
			const inlineChildren = children.filter(child => !BLOCK_NODE_TYPES.has(child.type));
			const blockChildren = children.filter(child => BLOCK_NODE_TYPES.has(child.type));
			const labelParagraph = {
				type: 'paragraph',
				children: [
					{
						type: 'strong',
						children: [{ type: 'text', value: `${field.name}:` }],
					},
					...(inlineChildren.length ? [{ type: 'text', value: ' ' }, ...inlineChildren] : []),
					...(tagNode ? [tagNode] : []),
				],
			};
			if (!blockChildren.length) {
				return labelParagraph as Node;
			}
			const blocks: Node[] = [];
			let listItems: Node[] = [];
			const flushListItems = () => {
				if (listItems.length) {
					blocks.push({ type: 'list', ordered: false, spread: false, children: listItems } as Node);
					listItems = [];
				}
			};
			for (const child of blockChildren) {
				if (child.type === 'listItem') {
					listItems.push(child);
				} else {
					flushListItems();
					blocks.push(child);
				}
			}
			flushListItems();
			return { type: 'root', children: [labelParagraph, ...blocks] } as Node;
		},
	};
}
