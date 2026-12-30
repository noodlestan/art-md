/**
 * The NaturalExpression construct — reach for it when an expression sits
 * inside a field or block: inline content such as emphasis, code, and
 * links.
 */
export { createNaturalExpression } from './factory/index.js';
export { createNaturalExpressionFromNode } from './parser/index.js';
export { createNaturalExpressionToMdast } from './serializer/index.js';

export type { NaturalExpression } from './types.js';
export type { NaturalExpressionFactoryData } from './factory/index.js';
