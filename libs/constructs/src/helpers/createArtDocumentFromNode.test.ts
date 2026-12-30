import { describe, expect, it, vi } from 'vitest';

import { createArtDocumentFromNode } from './createArtDocumentFromNode.js';

vi.mock('@art-md/primitives', async () => {
	const actual = await import('@art-md/primitives');
	const { nodePositionMock } =
		await import('@art-md/primitives/test-helpers/parser/nodePositionMock.js');
	return {
		...actual,
		...nodePositionMock(),
	};
});

describe('createArtDocument', () => {
	it('WHEN creating an ArtDocument from a root node', async () => {
		const root = { type: 'root' };

		const result = createArtDocumentFromNode(root);

		expect(result.construct).toBe('Document');
		expect(result.children).toEqual([]);
	});
});
