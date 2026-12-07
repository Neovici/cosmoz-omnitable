---
'@neovici/cosmoz-omnitable': major
---

feat: keep expanded/collapsed and folded state across immutable data refreshes

Row and group state is keyed on item identity (`item.id` when present, the object ref
otherwise), so expanding or folding survives data updates that replace item objects and
stays consistent with the selection. State lookups never write state.

Major: this is part of a series targeting a major release (internals refactor + removals
in `grouped-list/*`). This change alone removes published `grouped-list/*` entry points
(`use-weak-state.js` and six `utils.js` exports) and changes `prepareData`'s signature —
breaking for deep importers under strict semver.
