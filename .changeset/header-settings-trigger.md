---
'@neovici/cosmoz-omnitable': minor
---

Render the ⋮ settings as a single in-flow instance at the header level in both layouts. The `hide-select-all` variant places it in the leading slot via `order` on `::part(trigger)`, and `part="settings"` is exposed in both variants. The `display: contents` settings host makes the trigger a flex item of the header, so flex alignment centers it vertically and its position no longer depends on tween-animated cell widths. In mini mode the trigger previously landed outside the table box and was clipped; it is now visible.
