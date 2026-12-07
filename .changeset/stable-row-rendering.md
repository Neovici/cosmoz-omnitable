---
'@neovici/cosmoz-omnitable': minor
---

feat: stable row rendering with targeted rev invalidation

Rows keep a stable render identity and refresh in place: a derived-state change
(selection, expand, fold) bumps `rev` only on the rows its key diff touches,
instead of re-rendering every mounted row (measured: one check now re-renders 1
row / 0.018 ms instead of every mounted row / 24 renders / 0.32 ms). Row handlers
decide at call time (selection direction, range `flatData`, event indexes), so
long-lived row callbacks can no longer commit stale state.

Note for custom `renderItem`/`renderGroup` renderers: rows no longer re-render as
a side effect of selection or fold changes, so state derived from outside the
`params` argument must be read live. The `params` values stay the render contract
and stay fresh.
