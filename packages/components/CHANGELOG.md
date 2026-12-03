# @enterpriseui/components

## 0.2.1

### Patch Changes

- 465eff5: Keep the accessible description of Calendar days readable when several events share a day: consecutive event lines now keep their separating space under stricter accessible-description engines.
- @enterpriseui/tokens@0.2.1

## 0.2.0

### Minor Changes

- 53d7505: Add tree-shakeable named icon components (`PlusIcon`, `ArrowUpIcon`, …).
  `<Icon name="…">` and `ICONS` remain available as the full-set convenience API.
  Static internal icon usages now import named components, so common components
  no longer pull the whole icon set.

### Patch Changes

- @enterpriseui/tokens@0.2.0
