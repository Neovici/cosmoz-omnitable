---
'@neovici/cosmoz-omnitable': patch
---

Review cleanups, with three behavior notes.

**Group rows no longer re-render at column-set changes.** The prompt fallback
targets item rows only — the default `renderGroup` reads none of the three
sets (measured: 6 group re-renders per hide gesture) — and a re-grouping with
the same members keeps its group wrappers, so a column-set change reaches
group rows as nothing at all. A custom `renderGroup` that renders the sets
therefore has no column-set channel: it exposes a carrier element or reads
live (the `stable-row-rendering` note applies to it unchanged).

**A `rowPartFn` identity change re-stamps the mounted rows' `part` strings.**
They used to stay stale at runtime changes (the wrapper had lost the
dependency and there was no `.rev` channel); the refresh now rides the
renderer identity, like any intentional callback change.

**The settle window is anchored at the mount and its quiet edge is
inclusive.** `useSettle` judged the first change from the time origin — the
same change led on an old page and trailed on a young one — and treated a
change exactly `delay` after the previous one as trailing. The startup's set
changes now coalesce into one apply `delay` ms after the last one, and a
change at the boundary leads.

New: `PoolMetrics.binds` — row rebind commits, the counter the perf budgets
assert on.
