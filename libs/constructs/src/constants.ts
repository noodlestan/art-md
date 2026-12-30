import { createDocument, createDocumentToMdast } from './constructs/Document/index.js';
import {
	createFieldBlock,
	createFieldBlockParser,
	createFieldBlockToMdast,
} from './constructs/FieldBlock/index.js';
import {
	createFieldInline,
	createFieldInlineParser,
	createFieldInlineToMdast,
} from './constructs/FieldInline/index.js';
import {
	createNaturalBlock,
	createNaturalBlockParser,
	createNaturalBlockToMdast,
} from './constructs/NaturalBlock/index.js';
import {
	createNaturalExpression,
	createNaturalExpressionToMdast,
} from './constructs/NaturalExpression/index.js';
import {
	createSectionBlock,
	createSectionBlockParser,
	createSectionBlockToMdast,
} from './constructs/SectionBlock/index.js';
import { createTag } from './constructs/Tag/index.js';
import type { ConstructParserFactory, ConstructSerializerFactory } from './constructs/types.js';

export const FACTORIES = [
	{
		name: 'Document',
		factory: createDocument,
	},
	{
		name: 'FieldBlock',
		factory: createFieldBlock,
	},
	{
		name: 'FieldInline',
		factory: createFieldInline,
	},
	{
		name: 'NaturalBlock',
		factory: createNaturalBlock,
	},
	{
		name: 'NaturalExpression',
		factory: createNaturalExpression,
	},
	{
		name: 'SectionBlock',
		factory: createSectionBlock,
	},
	{
		name: 'Tag',
		factory: createTag,
	},
];

export const CONSTRUCT_PARSERS: ConstructParserFactory[] = [
	createFieldBlockParser,
	createFieldInlineParser,
	createSectionBlockParser,
];

export const DEFAULT_CONSTRUCT_PARSER = createNaturalBlockParser;

export const CONSTRUCT_SERIALIZERS: ConstructSerializerFactory[] = [
	createDocumentToMdast,
	createFieldBlockToMdast,
	createFieldInlineToMdast,
	createNaturalBlockToMdast,
	createNaturalExpressionToMdast,
	createSectionBlockToMdast,
];
