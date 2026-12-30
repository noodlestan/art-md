import type { ParserVisitContext } from '@art-md/primitives';
import { nodePosition } from '@art-md/primitives';
import type { Paragraph, Strong } from 'mdast';

import { stripStrong } from '../../../../../private/fields/index.js';
import { rawSlice } from '../../../../../private/mdast/index.js';
import { extractTags } from '../../../../../private/tags/index.js';
import { type FieldBlock, createFieldBlock } from '../../../index.js';

export function createFieldBlockFromNode(
	paragraph: Paragraph,
	context: ParserVisitContext,
): FieldBlock | null {
	const strong = paragraph.children[0] as Strong;
	const paragraphRaw = rawSlice(paragraph, context);
	const strongRaw = rawSlice(strong, context);

	const afterStrong = paragraphRaw.slice(strongRaw.length);
	const { tags, stripped } = extractTags(afterStrong);
	if (stripped.trim().length > 0) {
		return null;
	}
	const inner = stripStrong(strong, context);
	const colonIndex = inner.indexOf(':');

	const field = createFieldBlock({
		name: inner.slice(0, colonIndex).trim(),
		tags,
	});
	field.position = nodePosition(paragraph);

	return field;
}
