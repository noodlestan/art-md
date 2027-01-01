# CHANGELOG

## 0.0.12

### Added

- **Package constants in meta:** `dist/meta.json` includes a `package` entity named `constants` with `FACTORIES`, `CONSTRUCT_PARSERS`, `DEFAULT_CONSTRUCT_PARSER`, and `CONSTRUCT_SERIALIZERS`.

### Fixed

- **Parser factory descriptions in meta:** `createFieldBlockParser`, `createFieldInlineParser`, `createNaturalBlockParser`, and `createSectionBlockParser` now carry their descriptions in `dist/meta.json`.

## 0.0.11

### Changed

- **Extraction** — `dist/meta.json` now emits `construct` entities with per-part symbols (`factory`/`parser`/`serializer`) instead of per-directory fragment modules; `helpers` remains a module entity.

## 0.0.10

### Added

- **Named factories** — `create{Construct}` factories and `{Construct}FactoryData` types exported from the package entry.

### Fixed

- **Inline-value serialization** — list children emit as bullet lists under the field; empty fields emit no stray `&#x20;`.

### Changed

- **Source layout** — regrouped by construct; registries in `src/constants.ts`; `src/index.ts` sole barrel. Public root surface preserved (plus the named exports above).
- **Test-helper deep paths (breaking)** — restructured under `@art-md/constructs/test-helpers/*`; breaking for external deep imports, none in-repo.

## 0.0.9

### Changed

- **Test helpers** – Import construct types from the public `@art-md/constructs` surface instead of `src/factories` paths; publish only `src/test/helpers` instead of the whole `src/`.
- **Dependency pins** — depends on `@art-md/primitives@0.0.9`.

## 0.0.8

### Added

- **Extraction** — `npm run extract` writes `dist/meta.json`, the module and symbol metadata the docs site renders.
- **Authored copy** — one-line module and symbol descriptions across the 33 extracted modules.

### Changed

- **Dependency pins** — depends on `@art-md/primitives@0.0.8`.

## 0.0.7

### Changed

- **Exact dependency pins** — depends on `@art-md/primitives@0.0.7` instead of `*`.

## 0.0.6

### Changed

- **Update dependencies** - `mdast-util-from-markdown@2.1.0`

## 0.0.5

### Fixed

- **Package exports** — now target the dist build rather than the TypeScript source.

## 0.0.4

### Removed

- **`kind` from `SectionBlock` (breaking):** the `kind?` member is gone from the type, the factory data, and `createSectionBlock`. A heading's text is never split: `SectionBlock.name` is the whole heading text. Consumers that interpret headings as `Kind: Name` parse the text themselves.

### Docs

- **Round-trip fidelity:** full-text names serialise verbatim — a heading such as `## Module: Greeting` no longer degrades to `## Greeting` on write. Claim restated as structural fidelity, not byte-identity: extraneous whitespace, CRLF, and heading indentation are normalised per CommonMark; exactly one final newline.

## 0.0.3

### Fixed

- **Package entry point:** `main` declares `./src/index.ts`, but `files` published only `dist/`, publish `src/` instead.

## 0.0.2

### Documented

- Architecture knowledge and README updated.

## 0.0.1

### Added

- **Construct registry:** open block and inline construct maps with extension via declaration merging, and the `Construct` union with `BlockContent`/`InlineContent` subsets.
- **Construct factories:** factory functions building each construct record from plain factory-data.
- **Construct Parser contract:** `ConstructProcessor`, `ConstructIntegrator`, `ConstructParser`, and `ConstructParserFactory` hooks that drive construct-agnostic detection.
- **Construct Parser registry:** ordered `CONSTRUCT_PARSERS` factory list, `DEFAULT_CONSTRUCT_PARSER` fallback, and document root creation.
- **Construct Serializer contract:** `ConstructSerializer` and `ConstructSerializerFactory`, registering adapters by construct name.
- **Construct Serializer registry:** `CONSTRUCT_SERIALIZERS` factory list for markdown restoration.
- **Document:** document root construct produced from the mdast tree.
- **Construct: Tag:** trailing `(#tag)` metadata construct shared across tag-supporting constructs.
- **Construct: NaturalExpression:** pass-through expression retaining mdast type, attributes, value, and recursive children.
- **Construct: NaturalBlock:** fallback construct capturing unclaimed block content as natural markdown.
- **Construct: FieldInline:** inline field with a `**Name:**` label, phrasing children converted to expressions, and trailing `(#tag)` tags.
- **Construct: FieldBlock:** block field with a `**Name:**` label that captures following blocks as children until a boundary construct arrives.
- **Construct: SectionBlock:** heading-based nesting construct with depth hierarchy, kind detection, and `(#tag)` tags.
- **Shared parsing helpers:** field-label detection, raw source slicing, trailing `(#tag)` extraction, and natural expression conversion.
- **Shared serialization helpers:** `(#tag)` restoration in the correct position.

### Tested

- Exhaustive unit coverage for all construct factories, parser hooks, serializers, and shared helpers.

### Documented

- Architecture references for the API, factories, parsers, and serializers.
