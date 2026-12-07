---
'@neovici/cosmoz-omnitable': minor
---

feat: live row height measurement without observer loops

The `recycleRows` pool measures its rows through a `ResizeObserver` whose
callback only collects `borderBoxSize` readings — every write (Fenwick update,
re-anchor, transform, spacer height) lands in one coalesced rAF, so the
measure→write→measure loop that forced error suppressors on the tests is gone
(0 "ResizeObserver loop…" errors over 30 expand/collapse + scroll rounds,
without any suppressor). Measurement re-arms at every rebind — a recycled row
of identical size measures its new index instead of staying on its estimate —
and each flush validates the `(item, index)` link its reading was delivered
for, dropping the ones the measure↔rebind race made stale. `measure="sync"`
opts into a forced post-commit measurement pass (0 px transient at height
changes); the default keeps estimates plus anchored correction. Estimate
refits moved off the per-frame path.

Level: minor — additive surface, no existing contract changed; same series as
`recycleRows`. Added: the `measure` option on `recycleRows`, the `PoolMetrics`
type, and the `recycleRowsMetrics` property published on the host element — a
frozen, read-only view (live counters, a cloned `measuredIndexes` set) through
which consumers observe the pipeline without being able to mutate it.
