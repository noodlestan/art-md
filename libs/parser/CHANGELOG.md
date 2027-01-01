# CHANGELOG

## 0.0.11

### Added

- **Constants in meta:** the `mdast` module now declares `BLOCK_TYPES` (`Set<string>`) with its description in `dist/meta.json`.

### Fixed

- **Qualified context links:** `ParseContext` and `ParserVisitContext` links now target `@art-md/primitives:parser/context`.

## 0.0.10

### Changed

- **Exact dependency pins** — depends on `@art-md/primitives@0.0.9` and `@art-md/constructs@0.0.10`.

## 0.0.9

### Changed

- **Test helpers** – `createDocumentVisitContextMock` replicates the internal `DocumentVisitContext` shape from public `@art-md/primitives` types instead of importing `src/private`; publish only `src/test/helpers` instead of the whole `src/`.
- **Exact dependency pins** — depends on `@art-md/primitives@0.0.9` and `@art-md/constructs@0.0.9`.

## 0.0.8

### Changed

- **Qualified cross-package links** — `{@link}` targets now carry the owning package and module (`{@link @art-md/primitives:context#ParseContext}`-style), resolving to the dependency's docs page.
- **Authoring rules alignment** — module descriptions carry the what/when; per-symbol descriptions no longer repeat it.
- **Exact dependency pins** — depends on `@art-md/primitives@0.0.8` and `@art-md/constructs@0.0.8`.

## 0.0.7

### Added

- `prepack` lifecycle regenerates `dist/meta.json` at pack and publish time, so releases can never ship stale meta.

### Changed

- `{@link}` targets re-authored as `entity#symbol` expressions, resolving to the owning module's page anchor.

## 0.0.6

### Changed

- **Exact dependency pins** — depends on `@art-md/primitives@0.0.7` and `@art-md/constructs@0.0.7` instead of `*`.

## 0.0.5

### Changed

- **Update dependencies** - `mdast-util-from-markdown@2.1.0`

## 0.0.4

### Fixed

- **Package exports** — now target the dist build rather than the TypeScript source.

## 0.0.2

### Added

- **Config injection:** `createDefaultParserConfig()` and the `ParserConfig` type are now exported from the package entry point, so callers can supply their own construct list and default construct.
- **Context-aware overload:** a new `parse(context, markdown, config)` overload accepts a leading `ParseContext`, which is threaded into the document visit and returned on the result.

### Changed

- **BREAKING — entry point signature:** `parse(markdown)` becomes `parse(markdown, config)`. The `ParserConfig` argument is mandatory, and the context-free overload builds a default `ParseContext` internally.
- **BREAKING — return type:** `parse()` now returns a `ParseResult` (`{ document, context }`) instead of a bare `ArtDocument`. Read `result.document` to obtain the document.

### Tested

- Unit coverage for both `parse()` overloads, covering config-driven construction, parse context propagation, and the defaulted context.

### Documented

- `knowledge/api.md` updated with the new entry point signatures and the `ParseResult` return contract.

## 0.0.1

### Added

- **Markdown parsing:** `parse(markdown)` transforms raw markdown into an `ArtDocument`.
- **Construct-agnostic detection:** drives construct recognition purely through the `@art-md/constructs` contract types, never naming a concrete construct.
- **Parser config:** configurable `defaultConstruct` fallback and ordered construct list, bundled into a default config.
- **Document builder:** mdast visit loop that claims nodes through construct processors, integrates records with nesting-aware context mutation, and falls back to a default construct for unclaimed block content.
- **Document context:** mdast tree generation, document root creation, and source wrapping into a parser visit context.
- **Mdast helpers:** block-type classification driving natural-content fallback.

### Tested

- Unit coverage for parse entry point, default config, document builder, document context, and mdast helpers.

### Documented

- Architecture references for the parser API, mdast mapping, and document builder.
