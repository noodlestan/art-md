/**
 * The FieldBlock construct — reach for it when content sits under a
 * `**Name:**` field label: a labelled block of nested content with optional
 * tags.
 */
export { createFieldBlock } from './factory/index.js';
export { createFieldBlockParser } from './parser/index.js';
export { createFieldBlockToMdast } from './serializer/index.js';

export type { FieldBlock } from './types.js';
export type { FieldBlockFactoryData } from './factory/index.js';
