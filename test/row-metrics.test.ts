import { expect } from '@open-wc/testing';

import {
	Fenwick,
	HeightCache,
	reanchorDelta,
	type PrefixSource,
} from '../src/grouped-list/row-metrics';

interface Row {
	id: string;
	kind: 'group' | 'item';
	label: string;
}

const row = (id: string, kind: Row['kind'] = 'item'): Row => ({
		id,
		kind,
		label: `row ${id}`,
	}),
	estimateOf = (item: Row): number => (item.kind === 'group' ? 60 : 48),
	makeCache = (): HeightCache<Row> =>
		new HeightCache({ keyOf: (item) => item.id, estimateOf });

suite('row-metrics', () => {
	suite('Fenwick', () => {
		// Regression: a build that adds into an already populated array doubles
		// the heights and corrupts set() (prefix(5)=84 with heights[0]=96).
		const heights = [96, 24, 12, 48, 60, 36];

		test('builds exact prefixes from the heights without doubling them', () => {
			const f = new Fenwick(heights);
			expect(f.size).to.equal(6);
			expect(f.prefix(0)).to.equal(0);
			expect(f.prefix(1)).to.equal(96);
			expect(f.prefix(2)).to.equal(120);
			expect(f.prefix(5)).to.equal(240);
			expect(f.prefix(5)).to.be.at.least(heights[0]);
			expect(f.total).to.equal(276);
		});

		test('keeps prefix/total consistent with a naive reference after sets', () => {
			const f = new Fenwick(heights),
				ref = [...heights],
				expectConsistent = () => {
					let sum = 0;
					for (let i = 0; i <= ref.length; i += 1) {
						expect(f.prefix(i)).to.equal(sum);
						sum += ref[i] ?? 0;
					}
					expect(f.total).to.equal(sum);
				};

			f.set(0, 48);
			ref[0] = 48;
			expectConsistent();

			f.set(5, 96);
			ref[5] = 96;
			expectConsistent();

			f.set(3, 48);
			expectConsistent();

			f.set(3, 8);
			ref[3] = 8;
			expectConsistent();
		});

		test('prefix clamps outside [0, size]', () => {
			const f = new Fenwick(heights);
			expect(f.prefix(-3)).to.equal(0);
			expect(f.prefix(0)).to.equal(0);
			expect(f.prefix(f.size)).to.equal(f.total);
			expect(f.prefix(f.size + 2)).to.equal(f.total);
		});

		test('set ignores out-of-range indexes', () => {
			const f = new Fenwick(heights);
			f.set(-1, 1);
			f.set(f.size, 1);
			expect(f.total).to.equal(276);
		});

		test('indexAt maps an offset to the row spanning it (half-open)', () => {
			const f = new Fenwick([10, 10, 10, 10, 10]);
			expect(f.indexAt(-1)).to.equal(0);
			expect(f.indexAt(0)).to.equal(0);
			expect(f.indexAt(9.5)).to.equal(0);
			// an edge belongs to the row below it: scrollTop 10 shows row 1 on top
			expect(f.indexAt(10)).to.equal(1);
			expect(f.indexAt(25)).to.equal(2);
			expect(f.indexAt(49.999)).to.equal(4);
			expect(f.indexAt(f.total)).to.equal(f.size);
			expect(f.indexAt(f.total + 500)).to.equal(f.size);
		});

		test('indexAt resolves through zero-height rows', () => {
			const f = new Fenwick([0, 10, 0, 0, 5]);
			expect(f.indexAt(0)).to.equal(1);
			expect(f.indexAt(5)).to.equal(1);
			expect(f.indexAt(10)).to.equal(4);
			expect(f.indexAt(14.5)).to.equal(4);
			expect(f.indexAt(15)).to.equal(f.size);
		});

		test('indexAt agrees with prefix over a sampled range', () => {
			const sampled = Array.from(
					{ length: 57 },
					(_, i) => ((i * 7) % 5) * 8 + (i % 3 === 0 ? 0 : 20),
				),
				f = new Fenwick(sampled);

			for (let x = 0; x < f.total; x += 3.5) {
				const i = f.indexAt(x);
				expect(f.prefix(i)).to.be.at.most(x);
				expect(x).to.be.lessThan(f.prefix(i + 1));
			}

			sampled.forEach((h, i) => {
				if (h > 0) {
					expect(f.indexAt(f.prefix(i))).to.equal(i);
				}
			});
		});

		test('handles an empty index', () => {
			const f = new Fenwick([]);
			expect(f.size).to.equal(0);
			expect(f.total).to.equal(0);
			expect(f.prefix(0)).to.equal(0);
			expect(f.indexAt(0)).to.equal(0);
			expect(f.indexAt(42)).to.equal(0);
		});

		test('stays fast on 10k rows (anti-regression)', () => {
			const f = new Fenwick(
					Array.from({ length: 10000 }, (_, i) => 20 + ((i * 31) % 40)),
				),
				start = performance.now();
			let acc = 0;
			for (let i = 0; i < 10000; i += 1) {
				acc += f.indexAt(i * 3.7);
				acc += f.prefix(i % 10000);
			}
			const elapsed = performance.now() - start;
			expect(acc).to.be.a('number');
			expect(elapsed).to.be.lessThan(10);
		});
	});

	suite('HeightCache', () => {
		test('returns the per-type estimate at miss', () => {
			const cache = makeCache();
			expect(cache.get(row('a'))).to.equal(48);
			expect(cache.get(row('g', 'group'))).to.equal(60);
		});

		test('returns the measured height once set, and set overwrites', () => {
			const cache = makeCache(),
				item = row('a');
			cache.set(item, 72);
			expect(cache.get(item)).to.equal(72);
			cache.set(item, 40);
			expect(cache.get(item)).to.equal(40);
		});

		test('a measured zero is a measurement, not a miss', () => {
			const cache = makeCache(),
				item = row('a');
			cache.set(item, 0);
			expect(cache.get(item)).to.equal(0);
		});

		test('keys on keyOf identity, not object ref', () => {
			const cache = makeCache(),
				first = row('x'),
				second = row('x');
			expect(first).to.not.equal(second);
			cache.set(first, 72);
			expect(cache.get(second)).to.equal(72);
		});

		test('rebuild keeps measurements for surviving keys (ref-keying would not)', () => {
			const cache = makeCache(),
				a = row('a'),
				b = row('b'),
				gone = row('gone');
			cache.set(a, 72);
			cache.set(b, 40);
			cache.set(gone, 90);

			// immutable refresh: all-new object refs, one key dropped, one added
			const refreshed = [row('a'), row('b'), row('c', 'group')];
			cache.rebuild(refreshed);

			expect(cache.get(refreshed[0])).to.equal(72);
			expect(cache.get(refreshed[1])).to.equal(40);
			expect(cache.get(refreshed[2])).to.equal(60);
			expect(cache.get(row('gone'))).to.equal(48);
		});

		test('invalidate drops all measurements', () => {
			const cache = makeCache(),
				item = row('a');
			cache.set(item, 72);
			cache.invalidate();
			expect(cache.get(item)).to.equal(48);
		});
	});

	suite('reanchorDelta', () => {
		const flat: PrefixSource = {
			prefix: (index: number): number => index * 40,
		};

		test('compensates with the shift of rows above the anchor', () => {
			const oldModel = new Fenwick([40, 40, 40, 40]),
				grown = new Fenwick([80, 40, 40, 40]),
				shrunk = new Fenwick([20, 40, 40, 40]),
				below = new Fenwick([40, 40, 40, 80]);
			// row 0 shifts: the anchor moves by the same delta
			expect(reanchorDelta(oldModel, grown, 3)).to.equal(40);
			expect(reanchorDelta(oldModel, shrunk, 3)).to.equal(-20);
			// the changed row is the anchor itself: nothing above it moved
			expect(reanchorDelta(oldModel, grown, 0)).to.equal(0);
			// a change at or below the anchor leaves it in place
			expect(reanchorDelta(oldModel, below, 1)).to.equal(0);
		});

		test('works with any prefix source', () => {
			const steeper: PrefixSource = {
				prefix: (index: number): number => index * 55,
			};
			expect(reanchorDelta(flat, steeper, 5)).to.equal(75);
		});
	});
});
