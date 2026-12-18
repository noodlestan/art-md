import type { ArtDocument, ConstructBase } from '@art-md/primitives';

export const makeDocumentMock = <T extends ConstructBase = never>(options?: {
	children?: T[];
}): ArtDocument => ({
	construct: 'Document',
	children: (options?.children ?? []) as T[],
});
