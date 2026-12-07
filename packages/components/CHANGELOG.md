# @enterpriseui/components

## 0.4.0

### Minor Changes

- a7b06cf: Refresh bundled icon geometry from Lucide 0.545 to 1.87. Public icon names,
  `Icon`, `ICONS` and the named icon components are unchanged; 350 icons pick up
  upstream geometry fixes. `pocket` and `rail-symbol` were removed upstream and
  stay frozen at their 0.545 geometry so existing names keep working.

### Patch Changes

- @enterpriseui/tokens@0.4.0

## 0.3.1

### Patch Changes

- 51994ed: Treat only own keys of the `Form` error map as errors. `Field` and `RadioGroup` resolved `contextErrors[name]` through the prototype, so `name="constructor"` (or any inherited key) rendered a function as the error and React rejected it. Both now use an own-property check, like `Alert` does for its tone maps.
- @enterpriseui/tokens@0.3.1

## 0.3.0

### Minor Changes

- 625f77d: Support React 19 alongside React 18.3. The `react` and `react-dom` peer ranges are now `^18.3.0 || ^19.0.0`, and the built declarations are typechecked against both React 18 and React 19 types.

### Patch Changes

- 7ab4617: Keep `Alert` accessible when `tone` is a prototype key: an unknown tone now falls back to the info icon **and** the `status` role instead of rendering an invalid `role` value.
- @enterpriseui/tokens@0.3.0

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
