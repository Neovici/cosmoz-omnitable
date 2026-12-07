---
'@neovici/cosmoz-omnitable': minor
---

Deliver column-set changes to mounted rows as property updates — 0 row re-renders, one keyed cell per row per column — and settle the responsive application (~150 ms, leading edge plus drag end, with a 150 ms floor between two applications) so a resize storm ends with one re-layout instead of one per event, while the width writes stay fluid.

**Behavior change** — `use-layout` treats an unmeasured canvas as "no layout" instead of the old "every column collapsed". The old answer leaked a phantom full-collapse set into the rows and the settings UI: `cosmoz-omnitable-settings` could throw over the `undefined` entries the transient minted, and `templatize` / `no-sort` were poisoned with phantom rows.

New: the `cosmoz-omnitable-item-minis` element (the row's mini-strip column-set carrier) and the `resizeSettleMs` property (the responsive settle window in ms, default 150).
