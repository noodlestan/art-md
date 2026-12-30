import { createDocumentToMdast } from '../constructs/Document/serializer/index.js';
import { createFieldBlockToMdast } from '../constructs/FieldBlock/serializer/index.js';
import { createFieldInlineToMdast } from '../constructs/FieldInline/serializer/index.js';
import { createNaturalBlockToMdast } from '../constructs/NaturalBlock/serializer/index.js';
import { createNaturalExpressionToMdast } from '../constructs/NaturalExpression/serializer/index.js';
import { createSectionBlockToMdast } from '../constructs/SectionBlock/serializer/index.js';
import type { ConstructSerializerFactory } from '../constructs/types.js';

export const CONSTRUCT_SERIALIZERS: ConstructSerializerFactory[] = [
	createDocumentToMdast,
	createFieldBlockToMdast,
	createFieldInlineToMdast,
	createNaturalBlockToMdast,
	createNaturalExpressionToMdast,
	createSectionBlockToMdast,
];

export type * from '../constructs/types.js';
