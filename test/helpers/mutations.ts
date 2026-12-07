/**
 * The `pool-mutations` fold, shared with the perf budgets: one mechanism for
 * classifying DOM churn (moves vs creations/destructions), so "0 rows created
 * while scrolling" means the same thing everywhere.
 */

export interface Tally {
	total: number;
	movePairs: number;
	atomicMoves: number;
	lifecyclePairs: number;
	netInserted: number;
	netRemoved: number;
	addedRows: number;
	removedRows: number;
	interiorChildList: number;
	patchRecords: number;
}

/** The `childList` slice of a `MutationRecord` — `summarize` also classifies
 * synthesized records (the atomic move form `moveBefore` emits). */
export interface ChildListRecord {
	type: string;
	target: Node;
	addedNodes: ArrayLike<Node>;
	removedNodes: ArrayLike<Node>;
}

/**
 * Folds each node's childList event sequence per the measured convention:
 * R->A across two records or one record holding the node on both sides =
 * move (`movePairs` / `atomicMoves`, spec §3.1/R1.e), A->R = lifecycle,
 * trailing A/R = net insert/delete. Row insertion/removal counts follow the
 * same fold: a moved row is a relocation (R2.a DOM-order move), never an
 * insertion. `characterData`/`attributes` records are the patch-only rebind
 * profile (plus the R2.d parking attributes) and land in `patchRecords`.
 * `interiorChildList` counts childList records not targeting the pool host
 * itself (a row interior rebuild).
 */
export const summarize = (
	records: readonly ChildListRecord[],
	poolHostClass = 'pool-host',
): Tally => {
	const events = new Map<Node, string[]>();
	const tally: Tally = {
		total: 0,
		movePairs: 0,
		atomicMoves: 0,
		lifecyclePairs: 0,
		netInserted: 0,
		netRemoved: 0,
		addedRows: 0,
		removedRows: 0,
		interiorChildList: 0,
		patchRecords: 0,
	};
	const isRow = (node: Node) =>
			node instanceof Element && node.localName === 'cosmoz-grouped-list-row',
		push = (node: Node, ev: string) => {
			const seq = events.get(node) ?? [];
			seq.push(ev);
			events.set(node, seq);
		};
	for (const record of records) {
		if (record.type !== 'childList') {
			if (record.type === 'characterData' || record.type === 'attributes') {
				tally.patchRecords += 1;
			}
			continue;
		}
		tally.total += 1;
		if (
			!(record.target instanceof HTMLElement) ||
			!record.target.classList.contains(poolHostClass)
		) {
			tally.interiorChildList += 1;
		}
		const added = Array.from(record.addedNodes),
			removed = Array.from(record.removedNodes);
		for (const node of added) {
			push(node, removed.includes(node) ? 'M' : 'A');
		}
		for (const node of removed) {
			if (!added.includes(node)) {
				push(node, 'R');
			}
		}
	}
	for (const [node, seq] of events) {
		for (let i = 0; i < seq.length; i += 1) {
			const ev = seq[i],
				next = seq[i + 1];
			if (ev === 'M') {
				tally.atomicMoves += 1;
			} else if (next === undefined) {
				if (ev === 'A') {
					tally.netInserted += 1;
					tally.addedRows += isRow(node) ? 1 : 0;
				} else {
					tally.netRemoved += 1;
					tally.removedRows += isRow(node) ? 1 : 0;
				}
			} else if (ev === 'R' && next === 'A') {
				tally.movePairs += 1;
				i += 1;
			} else if (ev === 'A' && next === 'R') {
				tally.lifecyclePairs += 1;
				i += 1;
			}
		}
	}
	return tally;
};

/** Records churn under `target` and folds it live — `tally()` at checkpoints. */
export const watchMutations = (
	target: Node,
): { tally: () => Tally; reset: () => void; stop: () => void } => {
	const records: ChildListRecord[] = [],
		observer = new MutationObserver((batch) => {
			records.push(...(batch as unknown as ChildListRecord[]));
		});
	observer.observe(target, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true,
	});
	return {
		tally: () => summarize(records),
		// a phase boundary: sequences cut here fold from scratch, so a mount
		// before the window cannot pair with a move inside it
		reset: () => {
			records.length = 0;
		},
		stop: () => observer.disconnect(),
	};
};
