/**
 * The `@art-md/constructs` public surface.
 *
 * Re-exports the construct factories, parsers, and serializers, the
 * registries that collect them, and the document entry point.
 */
export * from './constants.js';

export { createDocument } from './constructs/Document/index.js';
export { createFieldBlock } from './constructs/FieldBlock/index.js';
export { createFieldInline } from './constructs/FieldInline/index.js';
export { createNaturalBlock } from './constructs/NaturalBlock/index.js';
export { createNaturalExpression } from './constructs/NaturalExpression/index.js';
export { createSectionBlock } from './constructs/SectionBlock/index.js';
export { createTag } from './constructs/Tag/index.js';

export type { DocumentFactoryData } from './constructs/Document/index.js';
export type { FieldBlockFactoryData } from './constructs/FieldBlock/index.js';
export type { FieldInlineFactoryData } from './constructs/FieldInline/index.js';
export type { NaturalBlockFactoryData } from './constructs/NaturalBlock/index.js';
export type { NaturalExpressionFactoryData } from './constructs/NaturalExpression/index.js';
export type { SectionBlockFactoryData } from './constructs/SectionBlock/index.js';
export type { TagFactoryData } from './constructs/Tag/index.js';

export { createArtDocumentFromNode } from './helpers/index.js';

export type { FieldBlock } from './constructs/FieldBlock/index.js';
export type { FieldInline } from './constructs/FieldInline/index.js';
export type { NaturalBlock } from './constructs/NaturalBlock/index.js';
export type { NaturalExpression } from './constructs/NaturalExpression/index.js';
export type { SectionBlock } from './constructs/SectionBlock/index.js';
export type { Tag } from './constructs/Tag/index.js';

export type * from './constructs/types.js';
