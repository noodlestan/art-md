# Construct Factories

**Purpose:** A living guide for implementing the **factory** of a new construct. A factory is the simplest part of the contract — it builds a construct record from plain data. There are no hooks and no scenarios; a factory just maps factory-data to a record.

**Adding new constructs:** When a new construct is implemented, add its factory folder under `src/constructs/{Construct}/factory/`.

## The Factory Contract

```ts
// src/constructs/SectionBlock/factory/types.ts
export type SectionBlockFactoryData = {
  name: string;
  depth?: number;
  children?: ConstructBase[];
  tags?: Tag[];
};
```

```ts
// src/constructs/SectionBlock/factory/createSectionBlock.ts
export function createSectionBlock(data: SectionBlockFactoryData): SectionBlock {
  const section: SectionBlock = {
    construct: 'SectionBlock',
    name: data.name,
    children: data.children ?? [],
  };
  if (data.depth !== undefined) section.depth = data.depth;
  if (data.tags?.length) section.tags = data.tags;
  return section;
}
```

**Key point:** A factory takes factory-data and returns a fully-formed record. It sets the `construct` discriminator, applies defaults for optional fields, and only sets optional properties when present.

## Checklist for a New Construct Factory

- Define the record type in `types.ts`.
- Define the factory-data type in `factory/types.ts`.
- Implement `createX(data): X` in `factory/createX.ts`.
- Export the factory and both types from the construct's `index.ts`.
- Add the factory to `FACTORIES` in `src/constants.ts`.
