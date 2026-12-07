---
'@neovici/cosmoz-omnitable': patch
---

Deliver column-set changes to mounted rows as property updates — 0 row re-renders, one keyed cell per row per column — and settle the responsive application (~150 ms, leading edge plus drag end) so a resize storm ends with one re-layout instead of one per event, while the width writes stay fluid.
