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

Known limitation (breaking): applying `newItem` changes item identity — with the
default `byReference` comparator an edited selected row loses its checkmark;
pass a `compareItemsFn` (e.g. by id) to preserve selection across edits.

The same identity change leaves row-level bindings stale from the commit until
the applied `newItem` flows back through `data` and the row re-renders. Beyond
the minis and the expand section, that covers the row's `.dataItem` — so
`omnitable-item-click` reports the pre-edit `detail.item` (and its index) — and
the checkbox's `.dataItem`, i.e. what selection toggles act on. Only the
item-row's cells rebind to `newItem` immediately. Targeted row invalidation (the
`.rev` channel, part 5 of this series) removes the gap.
