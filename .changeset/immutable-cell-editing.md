---
'@neovici/cosmoz-omnitable': major
---

fix: immutable cell editing with old/new item notification

Cell edits no longer write to the application's item: `onItemChange` applies the
change to a copy (copy-on-write along the value path) and fires
`column-item-changed` with `item` (the untouched old reference) and `newItem` (the
changed copy). The item index and the group link moved to side tables
(`getItemIndex`, `getItemGroup`), so user items never gain `indexSymbol` or
`symbols.group` fields.

Major: this is part of a series targeting a major release. Breaking for consumers
that relied on `column-item-changed` mutating `detail.item` in place — apply
`detail.newItem` to your data instead. Also breaking for deep importers:
`indexSymbol` (`lib/utils.js`) and `symbols` (`grouped-list/utils.js`) are removed,
`IndexedItem`/`IndexedGroup` no longer carry the index symbol, `prepareData` no
longer annotates children (use `getItemGroup`), and `onItemChange` returns the
(new) item.
