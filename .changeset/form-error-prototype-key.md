---
'@enterpriseui/components': patch
---

Treat only own keys of the `Form` error map as errors. `Field` and `RadioGroup` resolved `contextErrors[name]` through the prototype, so `name="constructor"` (or any inherited key) rendered a function as the error and React rejected it. Both now use an own-property check, like `Alert` does for its tone maps.
