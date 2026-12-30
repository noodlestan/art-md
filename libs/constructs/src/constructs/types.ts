/* eslint-disable @typescript-eslint/no-explicit-any */

import type { MdastNode, ParserVisitContext } from '@art-md/primitives';
import type { Node } from 'mdast';

import type { FieldBlock } from './FieldBlock/index.js';
import type { FieldInline } from './FieldInline/index.js';
import type { NaturalBlock } from './NaturalBlock/index.js';
import type { NaturalExpression } from './NaturalExpression/index.js';
import type { SectionBlock } from './SectionBlock/index.js';
import type { Tag } from './Tag/index.js';

/**
 * Open registry of block-level constructs. Augment via declaration merging when new constructs land.
 *
 * @conventions-ignore Conventions: Typescript / Types / No Interface
 */
export interface BlockConstructMap {
	SectionBlock: SectionBlock;
	FieldBlock: FieldBlock;
	FieldInline: FieldInline;
	NaturalBlock: NaturalBlock;
}

/**
 * Open registry of inline/expression-level constructs. Augment via declaration merging when new constructs land.
 *
 * @conventions-ignore Conventions: Typescript / Types / No Interface
 */
export interface InlineConstructMap {
	NaturalExpression: NaturalExpression;
	Tag: Tag;
}

/** Open registry of all constructs. */
export type ConstructMap = BlockConstructMap & InlineConstructMap;

/** A block-level construct: any value of `BlockConstructMap`. */
export type BlockContent = BlockConstructMap[keyof BlockConstructMap];

/** An inline construct: any value of `InlineConstructMap`. */
export type InlineContent = InlineConstructMap[keyof InlineConstructMap];

/** Any construct: a value of `ConstructMap`, block or inline. */
export type Construct = ConstructMap[keyof ConstructMap];

/** The parse step that turns a node and visit context into a construct, or `null` when it does not apply. */
export type ConstructProcessor = {
	captureNode(context: ParserVisitContext, node: MdastNode): Construct | null;
};

/** The parse step that folds a captured construct back into the visit context. */
export type ConstructIntegrator = {
	integrate(context: ParserVisitContext, node: MdastNode, construct: Construct): ParserVisitContext;
};

/** A named parse unit pairing an optional processor with an optional integrator. */
export type ConstructParser = {
	readonly name: string;
	processor?: ConstructProcessor;
	integrator?: ConstructIntegrator;
};

/** Creates a fresh `ConstructParser`. */
export type ConstructParserFactory = () => ConstructParser;

/**
 * The contract a construct serializer implements: a `name` plus a `toMdast`
 * that rebuilds a node from the construct and its children.
 */
export type ConstructSerializer = {
	readonly name: string;
	toMdast(node: Construct, children: Node[]): Node;
};

/** Creates a fresh `ConstructSerializer`. */
export type ConstructSerializerFactory = () => ConstructSerializer;
