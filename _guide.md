# Guide: Art MD

> Host and manage the Art MD packages and tools, and their knowledge.

Monorepo containing the language spec, knowledge, and library source code. Planning artefacts are maintained in the `artificials` repository at `plan/md/`.

Planning is maintained in the `artificials` repository at `plan/md/`, using Workflow: Planning Work with one backlog per package, coordinating with Workflow: Roadmapping from one project-wide roadmap.

## Recommended Reading

Agents SHOULD scan these files for relevant clarifications when faced with ambiguity or omissions that may result from missing definitions.

- `_guide.md` — this file: system overview, layout, setup, verification.
- `artificials/plan/md/_records/project.art` — the project record (planning side).

## Repository Layout

```
_guide.md      — this file
_records/      — repository, namespace, and license records
knowledge/     — repository-level knowledge
cli/           — CLI packages
libs/          — library packages
spec/          — the artificial language specification
tests/         — integration test packages
```

## Records Management

Records are co-located with the resources they describe in `_records/` directories:

- **Repository:** `_records/repository.art`
- **Namespace:** `_records/namespace.art`
- **License:** `_records/license.art`

The project record lives on the planning side: `artificials/plan/md/_records/project.art`.

## Knowledge References

This repository maintains knowledge references at:

- `knowledge/index.md` — Repository-level knowledge.
- `cli/bin/knowledge/index.md` — Art Workspace Cli.
- `tests/codec/knowledge/index.md` — Codec Test Fixtures.
- `libs/constructs/index.md` — `@art-js/constructs`.
- `libs/parser/index.md` — `@art-js/parser`.
- `libs/primitives/index.md` — `@art-js/primitives`.
- `libs/serializer/index.md` — `@art-js/serializer`.

## Conventions

This repository follows strict conventions.

Read the convention indexes listed below and follow them when planning and executing work.

The following conventions apply to all packages in this repository:

- `./node_modules/@noodlestan/conventions-project-repository/art/index.md` — Project Repository conventions.
- `./node_modules/@noodlestan/conventions-repository/art/index.md` — Repository conventions.
- `./node_modules/@noodlestan/conventions-npm-manifest/art/index.md` — NPM Manifest conventions.
- `./node_modules/@noodlestan/conventions-package/art/index.md` — Package conventions.
- `./node_modules/@noodlestan/conventions-knowledge/art/index.md` — Knowledge conventions.
- `./node_modules/@noodlestan/conventions-typescript/art/index.md` — TypeScript conventions.
- `./node_modules/@noodlestan/conventions-unit-tests/art/index.md` — Unit Test conventions.

In case of ambiguity or conflict applying conventions, follow links from the convention indexes to extended convention files and read the examples there for what to follow and what to avoid.

## Workflows

Projects in this repository use the following workflows:

| Workflow / Path                                                            | Purpose                                                                                           |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Planning Work** `$DOMAINS/work/workflows/planning-work/workflow.art`     | Create and manage work item lifecycles, collecting operational instructions according to context. |
| **Delegating Work** `$DOMAINS/work/workflows/delegating-work/workflow.art` | Organize work delegation to sub-agents with validation, execution, and verification.              |
| **Executing Work** `$DOMAINS/work/workflows/executing-work/workflow.art`   | Organize work execution by sub-agents to produce completed, verified outcomes and feedback.       |
| **Deploying** `$DOMAINS/deployments/workflows/deploying/workflow.art`      | Organizes deployment of artefacts in operations.                                                  |

### Roadmapping and Planning Work

Planning artefacts for this repository are maintained in the `artificials` repository at `plan/md/`, with its own `_roadmap/` and `_backlog/`. Do not add planning artefacts to this repository.

## Operating Instructions

### Operating Instructions: Setting Up

**Instructions:**

Run from the repository root (monorepo):

```bash
npm ci # to install dependencies.
```

### Operating Instructions: Verifying Step

**Instructions:**

When making changes to parser, serializer, or constructs packages, execute from `tests/codec/`:

```bash
npm run test # runs test-parser and test-serializer against stable fixtures
```

To learn how to debug failed tests, read `./knowledge/design/art-md-fixture-tests.md`.

### Operating Instructions: Verifying Completion

**Instructions:**

Runs automatically on pre-commit hook (from the repository root):

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```
