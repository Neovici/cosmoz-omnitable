import { useLayoutEffect, useRef } from '@pionjs/pion';
import { isGroup } from '../grouped-list/utils';
import type { Column } from './types';
import { useSettle } from './use-settle';

/** Nominal: the list whose own rows are patched (gotcha #2). */
type GroupedListEl = HTMLElement;

interface RowElement extends HTMLElement {
	/** The flat item the slot is bound to — group rows carry a `GroupItem`. */
	item?: unknown;
	/** The `.rev` invalidation token (A5.1); a fresh identity re-renders. */
	rev?: unknown;
}

/** A default-renderer element that carries a column set (A4). */
interface ColumnsCarrier extends HTMLElement {
	columns?: Column[];
}

/** The column sets a row can carry (A4). */
export interface ColumnSets {
	columns: Column[];
	collapsedColumns: Column[];
	miniColumns: Column[];
}

interface Touched {
	columns: boolean;
	collapsed: boolean;
	minis: boolean;
}

/**
 * A8 budget: the responsive patch settles this long after the last change of
 * a resize burst. The width writes stay per frame (drag feedback); only the
 * column-set application to the rows waits.
 */
export const RESIZE_SETTLE_MS = 150;

/** The rows of `groupedList` itself — never a nested list's (gotcha #2). */
const rowsOf = (groupedList: GroupedListEl): RowElement[] =>
	Array.from(
		groupedList.querySelectorAll<RowElement>('cosmoz-grouped-list-row'),
	).filter(
		(row) => row.closest<GroupedListEl>('cosmoz-grouped-list') === groupedList,
	);

/** One row's own target for a selector — never a nested row's (gotcha #2). */
const ownTarget = <T extends Element>(
	row: RowElement,
	selector: string,
): T | null => {
	const el = row.querySelector<T>(selector);
	return el !== null &&
		el.closest<RowElement>('cosmoz-grouped-list-row') === row
		? el
		: null;
};

/** One signal's patch; `true` when the row has no target to patch. */
const patchSet = (
	row: RowElement,
	carrier: string,
	value: Column[],
): boolean => {
	const target = ownTarget<ColumnsCarrier>(row, carrier);
	if (target == null) {
		return true;
	}
	target.columns = value;
	return false;
};

/**
 * One row's prompt patch: the full set writes its carrier immediately (a
 * column edit rides it — `editable` must reach the cells within its own
 * frame); `true` when the row exposes no target for a changed set and has no
 * channel to patch — it re-renders once instead (a custom `renderItem`, the
 * mini card), prompt on purpose: `test/resize-rerender.test.js` pins the
 * re-render to the very frames of the change.
 */
const promptRow = (
	row: RowElement,
	sets: ColumnSets,
	touched: Touched,
): boolean => {
	if (touched.columns) {
		const itemRow = ownTarget<ColumnsCarrier>(row, 'cosmoz-omnitable-item-row');
		if (itemRow != null) {
			itemRow.columns = sets.columns;
		} else {
			return true;
		}
	}
	if (
		touched.collapsed &&
		ownTarget(row, 'cosmoz-omnitable-item-expand') == null
	) {
		return true;
	}
	if (touched.minis && ownTarget(row, 'cosmoz-omnitable-item-minis') == null) {
		return true;
	}
	return false;
};

/**
 * A4's prompt pass over the mounted rows. Group rows sit out the fallback:
 * the default `renderGroup` reads none of the three sets, so a set change is
 * no render input of theirs (measured: 6 group re-renders per hide gesture) —
 * and a custom `renderGroup` that renders the sets has no channel here either
 * (it exposes a carrier or reads live).
 */
const patchPrompt = (
	groupedList: GroupedListEl,
	sets: ColumnSets,
	touched: Touched,
): void => {
	// one token per pass — the same identity renders nothing (pion's `===`)
	const token = {};
	for (const row of rowsOf(groupedList)) {
		if (!isGroup(row.item) && promptRow(row, sets, touched)) {
			row.rev = token;
		}
	}
};

/**
 * A4/A8's settled pass: the responsive sets reach their carriers once per
 * settle window instead of once per resize event (a storm ends with one
 * re-layout, not one per event), through the same property updates whose
 * keyed `repeat` does the minimal cell delta.
 */
const patchResponsive = (
	groupedList: GroupedListEl,
	sets: ColumnSets,
	touched: Pick<Touched, 'collapsed' | 'minis'>,
): void => {
	for (const row of rowsOf(groupedList)) {
		if (touched.collapsed) {
			patchSet(row, 'cosmoz-omnitable-item-expand', sets.collapsedColumns);
			// Mirrors `?hidden` on render-item's own expand toggle. The group
			// fold shares the `expand` class and is never a target here.
			const toggle = ownTarget<HTMLElement>(
				row,
				'.itemRow-wrapper cosmoz-button.expand',
			);
			if (toggle != null) {
				toggle.toggleAttribute('hidden', sets.collapsedColumns.length === 0);
			}
		}
		if (touched.minis) {
			patchSet(row, 'cosmoz-omnitable-item-minis', sets.miniColumns);
		}
	}
};

const sameIdentity = (
	a: Pick<ColumnSets, 'collapsedColumns' | 'miniColumns'>,
	b: Pick<ColumnSets, 'collapsedColumns' | 'miniColumns'>,
): boolean =>
	a.collapsedColumns === b.collapsedColumns && a.miniColumns === b.miniColumns;

/**
 * A4: column sets reach mounted rows as property updates — never as row
 * re-renders — with the responsive half settled per A8. A row that exposes no
 * carrier for a changed set falls back to one re-render (the only channel it
 * has).
 */
export const useColumnSetPropagation = (
	host: HTMLElement & { resizeSettleMs?: number },
	sets: ColumnSets,
): void => {
	const settleMs = host.resizeSettleMs ?? RESIZE_SETTLE_MS,
		responsive = useSettle(
			{
				collapsedColumns: sets.collapsedColumns,
				miniColumns: sets.miniColumns,
			},
			settleMs,
			sameIdentity,
		),
		prompted = useRef(sets),
		patched = useRef(responsive);

	useLayoutEffect(() => {
		const prev = prompted.current!,
			touched: Touched = {
				columns: prev.columns !== sets.columns,
				collapsed: prev.collapsedColumns !== sets.collapsedColumns,
				minis: prev.miniColumns !== sets.miniColumns,
			};
		prompted.current = sets;
		if (!touched.columns && !touched.collapsed && !touched.minis) {
			return;
		}
		const groupedList =
			host.shadowRoot?.querySelector<GroupedListEl>('#groupedList');
		if (groupedList != null) {
			patchPrompt(groupedList, sets, touched);
		}
	}, [host, sets.columns, sets.collapsedColumns, sets.miniColumns]);

	useLayoutEffect(() => {
		const prev = patched.current!,
			touched = {
				collapsed: prev.collapsedColumns !== responsive.collapsedColumns,
				minis: prev.miniColumns !== responsive.miniColumns,
			};
		patched.current = responsive;
		if (!touched.collapsed && !touched.minis) {
			return;
		}
		const groupedList =
			host.shadowRoot?.querySelector<GroupedListEl>('#groupedList');
		if (groupedList != null) {
			patchResponsive(
				groupedList,
				{
					columns: sets.columns,
					collapsedColumns: responsive.collapsedColumns,
					miniColumns: responsive.miniColumns,
				},
				touched,
			);
		}
	}, [host, responsive.collapsedColumns, responsive.miniColumns]);
};
