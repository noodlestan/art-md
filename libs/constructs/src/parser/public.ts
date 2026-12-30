import { createFieldBlockParser } from '../constructs/FieldBlock/parser/index.js';
import { createFieldInlineParser } from '../constructs/FieldInline/parser/index.js';
import { createNaturalBlockParser } from '../constructs/NaturalBlock/parser/index.js';
import { createSectionBlockParser } from '../constructs/SectionBlock/parser/index.js';
import type { ConstructParserFactory } from '../constructs/types.js';

export { createArtDocumentFromNode } from './document/createArtDocumentFromNode.js';

export const CONSTRUCT_PARSERS: ConstructParserFactory[] = [
	createFieldBlockParser,
	createFieldInlineParser,
	createSectionBlockParser,
];
export const DEFAULT_CONSTRUCT_PARSER = createNaturalBlockParser;

export type * from '../constructs/types.js';
