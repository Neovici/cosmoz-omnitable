---
'@neovici/cosmoz-omnitable': minor
---

feat: tab order, parking and focus safety for the recycled row pool

The `recycleRows` pool keeps its DOM children in visual order (active rows by
index, parked rows at the tail), so Tab walks the rows the eye sees: reordering
uses `moveBefore` only — free with `connectedMoveCallback`, zero re-renders,
focus kept — with an `insertBefore` fallback restricted to unfocused rows and
the rebind tick. Rows outside the visible + overscan window (overscan ≥ 1 row
both ways) park as `inert` + `visibility: hidden`: unreachable for Tab, the
accessibility tree and hit-testing, and never painted, while reactivation
rebinds to the current data. The row under focus is pinned (R2.c/F7): never
recycled, parked or moved with `insertBefore`; when its data dies under focus
its binding freezes with a `data-stale-item` mark and `focusout` rebinds it to
the matching item or parks it.

Level: minor — no public contract changed; same series as `recycleRows`.
