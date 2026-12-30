/**
 * The FieldInline construct — reach for it when a field's content is inline
 * rather than nested blocks: a labelled block of expressions with optional
 * tags.
 */
export { createFieldInline } from './factory/index.js';
export { createFieldInlineParser } from './parser/index.js';
export { createFieldInlineToMdast } from './serializer/index.js';

export type { FieldInline } from './types.js';
export type { FieldInlineFactoryData } from './factory/index.js';
