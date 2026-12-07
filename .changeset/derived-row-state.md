---
'@neovici/cosmoz-omnitable': minor
---

feat: keep expanded/collapsed and folded state across immutable data refreshes

Row and group state is keyed on item identity (`item.id` when present, the object ref
otherwise), so expanding or folding survives data updates that replace item objects and
stays consistent with the selection. State lookups never write state.
