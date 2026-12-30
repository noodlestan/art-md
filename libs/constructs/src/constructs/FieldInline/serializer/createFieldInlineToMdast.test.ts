import { describe, expect, it } from 'vitest';

import { makeFieldInlineFixture, makeTagFixture } from '../../../test/helpers/index.js';

import { createFieldInlineToMdast } from './createFieldInlineToMdast.js';

describe('createFieldInlineToMdast', () => {
	it('WHEN converting an empty FieldInline emits only the strong label', () => {
		const toMdast = createFieldInlineToMdast();

		const result = toMdast.toMdast(makeFieldInlineFixture({ name: 'Purpose' }) as never, []);

		expect(result).toEqual({
			type: 'paragraph',
			children: [{ type: 'strong', children: [{ type: 'text', value: 'Purpose:' }] }],
		});
	});

	it('WHEN present appends tags without a separator space', () => {
		const toMdast = createFieldInlineToMdast();

		const result = toMdast.toMdast(
			makeFieldInlineFixture({ name: 'Purpose', tags: [makeTagFixture()] }) as never,
			[],
		);
		expect(result).toEqual({
			type: 'paragraph',
			children: [
				{ type: 'strong', children: [{ type: 'text', value: 'Purpose:' }] },
				{ type: 'text', value: ' (#test)' },
			],
		});
	});

	it('WHEN inline children are present keeps the separator space', () => {
		const toMdast = createFieldInlineToMdast();

		const result = toMdast.toMdast(
			makeFieldInlineFixture({ name: 'Purpose' }) as never,
			[{ type: 'text', value: 'hello' }] as never,
		);

		expect(result).toEqual({
			type: 'paragraph',
			children: [
				{ type: 'strong', children: [{ type: 'text', value: 'Purpose:' }] },
				{ type: 'text', value: ' ' },
				{ type: 'text', value: 'hello' },
			],
		});
	});

	it('WHEN a list child is present emits it as a sibling bullet list', () => {
		const toMdast = createFieldInlineToMdast();
		const list = {
			type: 'list',
			ordered: false,
			spread: false,
			children: [
				{
					type: 'listItem',
					children: [{ type: 'paragraph', children: [{ type: 'text', value: 'one' }] }],
				},
			],
		};

		const result = toMdast.toMdast(
			makeFieldInlineFixture({ name: 'Files' }) as never,
			[list] as never,
		);

		expect(result).toEqual({
			type: 'root',
			children: [
				{
					type: 'paragraph',
					children: [{ type: 'strong', children: [{ type: 'text', value: 'Files:' }] }],
				},
				list,
			],
		});
	});

	it('WHEN a bare list item child is present groups it into a list', () => {
		const toMdast = createFieldInlineToMdast();
		const listItem = {
			type: 'listItem',
			children: [{ type: 'paragraph', children: [{ type: 'text', value: 'one' }] }],
		};

		const result = toMdast.toMdast(
			makeFieldInlineFixture({ name: 'Files' }) as never,
			[listItem] as never,
		);

		expect(result).toEqual({
			type: 'root',
			children: [
				{
					type: 'paragraph',
					children: [{ type: 'strong', children: [{ type: 'text', value: 'Files:' }] }],
				},
				{ type: 'list', ordered: false, spread: false, children: [listItem] },
			],
		});
	});
});
