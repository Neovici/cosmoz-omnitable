---
'@neovici/cosmoz-omnitable': minor
---

feat: recycleRows swaps virtualize for a fixed DOM row pool

`renderCosmozGroupedList` swaps the `virtualize` directive for `recycleRows`
(new module `grouped-list/recycle-rows.js`, exported additively): row elements
are allocated once into a fixed pool and recycled in place, so scrolling rebinds
`(item, index, renderFn, renderCtx)` tuples and repositions with
`transform: translate3d` — no row element is created or destroyed while
scrolling (measured 0/0 over a 206-step scroll program). Row heights ride the
`HeightCache`/`Fenwick` metrics and a scroll anchor keyed on item identity keeps
the row under the window threshold in place across model rebuilds.

Level: minor — no public contract changed. `renderCosmozGroupedList` keeps its
exact surface, the `cosmoz-grouped-list-row` contract is untouched and
`visibilityChanged` keeps its non-bubbling `{first, last}` shape; the new module
is additive. (The series this lands in is a major release overall.)

Note: the direct dependency on `@lit-labs/virtualizer` is removed — consumers
that imported it transitively through this package must declare it themselves.
