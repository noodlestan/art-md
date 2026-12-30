# CHANGELOG

## 0.0.4

### Changed

- **Exact dependency pins** — depends on `@art-md/codec@0.0.8`.

## 0.0.3

### Changed

- **Exact dependency pins** — depends on `@art-md/codec@0.0.7`.

## 0.0.2

### Changed

- **Exact dependency pins** — depends on `@art-md/codec@0.0.5` instead of `*`.

## 0.0.1

### Added

- **Codec parser test:** `test-parser` parses every fixture's markdown through the codec and diffs the resulting `ArtDocument` against its snapshot, with `--write` and `--debug` output.
- **Codec serializer test:** `test-serializer` serializes each parser snapshot back to markdown through the codec and round-trips it against the original fixture.
- **Fixture suite:** 43 construct test fixtures covering natural blocks, sections, field blocks, field inlines, and tags.
- **Test harness:** fixture discovery, stable serialization, line diffing, filtered runs via `--path`/`--filter`, and summary reporting.
