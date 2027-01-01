# CHANGELOG

## 0.0.11

### Fixed

- **Interface descriptions in meta:** `ArtCodec`, `ParseResult`, `SerializeResult`, `ArtContentSource`, and `ArtDocumentSource` now carry their descriptions in `dist/meta.json`.

## 0.0.10

### Fixed

- **Qualified module names in published meta:** nested modules are now named by their root-relative path (`parser/context`, `serializer/context`, `parser/helpers`) instead of the bare directory basename. Previously both `context` modules collided on the name `context` and one was dropped by docs consumers. Top-level module names are unchanged.

## 0.0.9

### Changed

- **Test helpers** – Import document, construct, and parser-context types (and `createParseContext`) from the public `@art-md/primitives` surface instead of `src/` paths; publish only `src/test/helpers` instead of the whole `src/`.

## 0.0.8

### Added

- **Extraction** — `npm run extract` writes `dist/meta.json`, the module and symbol metadata the docs site renders.
- **Authored copy** — one-line module and symbol descriptions across the nine extracted modules.

## 0.0.7

### Added

- **Codec construct API** — `ArtCodec` gains `getConstructFactory(name)`, `create<C>(name, ...args)`, and `toText(construct)`.
- **Codec factory types** — `ConstructFactoryFunction` and `ConstructFactoryEntry` describe the registry entries any package can contribute.

## 0.0.6

### Changed

- **Update dependencies** - `mdast-util-from-markdown@2.1.0`

## 0.0.5

### Fixed

- **Package exports** — now target the dist build rather than the TypeScript source.

## 0.0.2

### Added

- **Codec contract:** `ArtCodec` interface declaring `parse()` and `serialize()` in both context-free and context-leading overloads, and returning `ParseResult` and `SerializeResult`.
- **Parse context:** `ParseContext` and `ParserContextData` types, plus `createParseContext()`, carrying the source `uri` through a parse.
- **Serialize context:** `SerializeContext` and `SerializerContextData` types, plus `createSerializeContext()`, carrying the source `uri` through a serialization.
- **Parse result:** `ParseResult` pairing the produced `ArtDocument` with the `ParseContext` used to produce it.
- **Serialize result:** `SerializeResult` pairing the produced markdown `content` with the `SerializeContext` used to produce it.
- **Source contracts:** `ArtContentSource` and `ArtDocumentSource` interfaces, plus `createArtDocumentSource()` wrapping a content source with codec-backed, memoized `readDocument` and `writeDocument()`.

### Changed

- **Parser visit context:** `ParserVisitContext` now carries a readonly `parseContext`, propagated into every child context; defaults to an empty-URI parse context when none is supplied.

### Tested

- Unit coverage for the parse and serialize context factories, the codec contract, the parse result, and the document source wrapper.

## 0.0.1

### Added

- **Construct model:** base construct typing with discriminator, optional source positions, container constructs with children, and a construct factory contract.
- **Parser context:** visit context carrying the active construct, source, child capture, nested contexts, parent traversal, and lifecycle hooks.
- **Source helpers:** mdast position and section-depth extraction.

### Tested

- Unit coverage for the parser context contract and source helpers.

### Documented

- Architecture references for the API and implementation.
