---
'@enterpriseui/components': patch
---

Keep `Alert` accessible when `tone` is a prototype key: an unknown tone now falls back to the info icon **and** the `status` role instead of rendering an invalid `role` value.
