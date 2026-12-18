import { createParseContext } from '@art-md/primitives';
import type { ParserVisitContext } from '@art-md/primitives';
import { vi } from 'vitest';

import { makeDocumentMock } from '../document/makeDocumentMock.js';

export const makeParserVisitContextMock = (options?: {
	markdown?: string;
}): ParserVisitContext => ({
	construct: makeDocumentMock(),
	parseContext: createParseContext({ uri: '' }),
	source: {
		tree: { type: 'root', children: [] } as never,
		markdown: options?.markdown ?? '',
	},
	captureChildConstruct: vi.fn(),
	onBeforeConstruct: vi.fn(),
	childContext: vi.fn(),
	parent: vi.fn(() => undefined),
});
